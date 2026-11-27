export function validateTakeawayOrder(data) {
    const errors = {};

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