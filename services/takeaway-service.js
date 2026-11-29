import {JsonRepository} from "../repositories/JsonRepository.js";
import {menu, sizes, MORNING_DISCOUNT, CODE_DISCOUNT} from "../config/menu.js";
import {ApplicationError} from "../errors/ApplicationError.js";

const takeawayRepository = new JsonRepository('takeaway');
await takeawayRepository.init();

export function validateTakeawayOrder(data) {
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

    const errorCount = Object.values(errors).length;
    if (errorCount)
        errors.general = `❌ Popraw zaznaczone pola${errorCount}, aby wykonać rezerwację.`;

    return errors;
}

export async function createNewTakeawayOrder(request) {
    const takeawayOrder = {
        time: request.time,
        drink: request.drink,
        size: request.size,
        quantity: request.quantity,
        extras: request.extras ?? [],
        code: request.code
    }
    return await takeawayRepository.save(takeawayOrder);
}

export async function findTakeawayOrder(id) {
    id = Number(id);
    const takeawayOrder = takeawayRepository.findById(id);
    if (!takeawayOrder)
        throw new ApplicationError(404, 'Nie znaleziono zamówienia', `Zamówienie o numerze ${id} nie zostało znalezione.`)
    const drink = menu[takeawayOrder.drink];
    const size = sizes[takeawayOrder.size];
    const price_per_piece = drink.base_price * size.multiplier;
    const quantity = takeawayOrder.quantity;
    const drink_sum = price_per_piece * quantity;
    const extras = takeawayOrder.extras.map(key => {
        const menuItem = menu[key]
        return {
            label: menuItem.label,
            sum: menuItem.base_price * quantity
        }
    })
    const sum = drink_sum + extras.reduce((acc, extra) => acc + extra.sum, 0);

    const discounts = [];
    let toPay = sum;

    if (Temporal.PlainTime.compare(Temporal.PlainTime.from(takeawayOrder.time), MORNING_DISCOUNT.until) < 0) {
        const value = roundToGrosz(toPay * MORNING_DISCOUNT.percent / 100);
        discounts.push({label: 'Poranna promocja', percent: MORNING_DISCOUNT.percent, discount: value});
        toPay -= value;
    }

    if (takeawayOrder.code) {
        const value = roundToGrosz(toPay * CODE_DISCOUNT.percent / 100);
        discounts.push({label: `Kod ${takeawayOrder.code.toUpperCase()}`, percent: CODE_DISCOUNT.percent, discount: value});
        toPay -= value;
    }
    return {
        id: `Z-${String(takeawayOrder.id).padStart(4, '0')}`,
        drink: {label: drink.label, base_price: drink.base_price, sum: drink_sum, price_per_piece: price_per_piece},
        size,
        quantity,
        extras,
        time: takeawayOrder.time,
        sum,
        charge: roundToGrosz(toPay),
        discounts: discounts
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
