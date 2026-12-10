export const MIN_PICKUP_MINUTES_AHEAD = 15;
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 10;
export const DISCOUNT_CODE_PATTERN = /^KAWA-\d{4}$/i;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export function validateOrder(data) {
    const errors = {};
    const now = new Date();

    if (!data.drink)
        errors.drink = '❌ Wybierz napój.';

    if (!data.size)
        errors.size = '❌ Wybierz rozmiar.';

    const quantity = Number(data.quantity);
    if (!Number.isInteger(quantity) || quantity < MIN_QUANTITY || quantity > MAX_QUANTITY)
        errors.quantity = `❌ Jednorazowo możesz zamówić od ${MIN_QUANTITY} do ${MAX_QUANTITY} napojów.`;

    if (!data.time)
        errors.time = '❌ Wybierz godzinę odbioru.';
    else if (!TIME_PATTERN.test(data.time))
        errors.time = '❌ Nieprawidłowa godzina odbioru.';
    else if (toMinutes(data.time) < now.getHours() * 60 + now.getMinutes() + MIN_PICKUP_MINUTES_AHEAD)
        errors.time = `❌ Godzina odbioru niedostępna - wybierz odbiór co najmniej ${MIN_PICKUP_MINUTES_AHEAD} minut od teraz.`;

    const code = data.code?.trim();
    if (code && !DISCOUNT_CODE_PATTERN.test(code))
        errors.code = '❌ Nieprawidłowy kod rabatowy (format: KAWA-1234).';

    return errors;
}

function toMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}
