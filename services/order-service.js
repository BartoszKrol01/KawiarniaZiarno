import {JsonRepository} from "../repositories/JsonRepository.js";
import {CODE_DISCOUNT, menu, MORNING_DISCOUNT, sizes} from "../config/menu.js";
import {ApplicationError} from "../errors/ApplicationError.js";
import {orderStatus, UPDATE_ORDER_STATUS_PROBABILITY, UPDATE_ORDER_STATUS_TIME_INTERVAL} from "../config/order.js";

const orderRepository = new JsonRepository('order');
await orderRepository.init();

export function validateOrder(data) {
    const errors = {};

    if (!data.drink)
        errors.drink = '❌ Wybierz napój.';

    if (!data.quantity || data.quantity < 1 || data.quantity > 10)
        errors.quantity = '❌ Jednorazowo możesz zamówić od 1 do 10 napojów';

    if (!isTimeValid(data.time)) {
        errors.time = '❌ Godzina odbioru niedostępna - wybierz odbiór co najmniej 15 minut od teraz.';
    }

    if (!isCodeValid(data.code?.trim())) {
        errors.code = '❌ Nieprawidłowy kod rabatowy (format: KAWA-1234)';
    }

    return errors;
}

export async function createOrder(request) {
    const order = {
        time: request.time,
        drink: request.drink,
        size: request.size,
        quantity: request.quantity,
        extras: [].concat(request.extras ?? []),
        code: request.code,
        status: orderStatus.accepted.key,
        createdAt: Temporal.Now.plainDateTimeISO().toString()
    }
    const savedOrder = await orderRepository.save(order);
    simulateOrderCompletion(savedOrder.id);
    return savedOrder;
}

async function simulateOrderCompletion(orderId) {
    const order = await orderRepository.findById(orderId);
    if (!order || !order.status || order.status === 'ready')
        return;

    const shouldUpdateStatus = Math.random() < UPDATE_ORDER_STATUS_PROBABILITY;
    if (shouldUpdateStatus) {
        const currentStatus = orderStatus[order.status];
        order.status = orderStatus[currentStatus.next].key;
        orderRepository.save(order);
    }
    setTimeout(() => simulateOrderCompletion(orderId), UPDATE_ORDER_STATUS_TIME_INTERVAL);
}

export function findOrderStatus(orderId) {
    orderId = Number(orderId);
    const order = orderRepository.findById(orderId);
    if (!order)
        throw new ApplicationError(404, 'Nie znaleziono zamówienia', `Zamówienie o numerze ${orderId} nie zostało znalezione.`)

    const thisOrderCreatedAt = Temporal.PlainDateTime.from(order.createdAt);
    const queueLength = orderRepository.findAll().filter(o => {
        const notCompleted = o.status !== 'ready';
        const createdAt = Temporal.PlainDateTime.from(o.createdAt)
        return notCompleted && Temporal.PlainDateTime.compare(thisOrderCreatedAt, createdAt) >= 0
    }).length

    return {
        status: orderStatus[order.status],
        queueLength,
        estimatedTime: queueLength * 5
    }
}

export async function findOrder(id) {
    id = Number(id);
    const order = orderRepository.findById(id);
    if (!order)
        throw new ApplicationError(404, 'Nie znaleziono zamówienia', `Zamówienie o numerze ${id} nie zostało znalezione.`)
    const drink = menu[order.drink];
    const size = sizes[order.size];
    const pricePerPiece = drink.basePrice * size.multiplier;
    const quantity = order.quantity;
    const drinkSum = pricePerPiece * quantity;
    const extras = order.extras.map(key => {
        const menuItem = menu[key]
        return {
            label: menuItem.label,
            sum: menuItem.basePrice * quantity
        }
    })
    const sum = drinkSum + extras.reduce((acc, extra) => acc + extra.sum, 0);

    const discounts = [];
    let toPay = sum;

    if (Temporal.PlainTime.compare(Temporal.PlainTime.from(order.time), MORNING_DISCOUNT.until) < 0) {
        const value = roundToGrosz(toPay * MORNING_DISCOUNT.percent / 100);
        discounts.push({label: 'Poranna promocja', percent: MORNING_DISCOUNT.percent, discount: value});
        toPay -= value;
    }

    if (order.code) {
        const value = roundToGrosz(toPay * CODE_DISCOUNT.percent / 100);
        discounts.push({label: `Kod ${order.code.toUpperCase()}`, percent: CODE_DISCOUNT.percent, discount: value});
        toPay -= value;
    }
    return {
        id: `Z-${String(order.id).padStart(4, '0')}`,
        drink: {label: drink.label, basePrice: drink.basePrice, sum: drinkSum, pricePerPiece},
        size,
        quantity,
        extras,
        time: order.time,
        sum,
        charge: roundToGrosz(toPay),
        discounts
    }
}

function isTimeValid(timeText) {
    if (!timeText)
        return false;

    const chosen = Temporal.PlainTime.from(timeText);
    const earliestPossiblePickupTime = Temporal.Now.plainTimeISO().add({minutes: 15});
    return Temporal.PlainTime.compare(chosen, earliestPossiblePickupTime) >= 0;
}

function isCodeValid(code) {
    if (!code)
        return true;
    return /^[A-Z]+-\d+$/u.test(code);
}

function roundToGrosz(value) {
    return Math.round(value * 100) / 100;
}
