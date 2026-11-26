import {MIN_RESERVATION_TIME_AHEAD} from "../config/open-hours.js";

export function validateReservation(data) {
    const errors = {};
    if (!isNameValid(data.name?.trim()))
        errors.name = '❌ Podaj imię i nazwisko (same litery, min. 2 słowa).';

    if (!isPhoneValid(data.phone?.trim()))
        errors.phone = '❌ Numer musi mieć 9 cyrf, np. 600 123 456.';

    if (!isDateValid(data.date, data.time))
        errors.date = '❌ Wybierz prawidłową przyszłą datę z co najmniej godzinnym wyprzedzeniem';

    if (data.people && data.people < 1 || data.people > 8)
        errors.people = '❌ Stolik pomieści od 1 do 8 osób.';

    if (data.note?.trim().length > 150)
        errors.note = '❌ Maksymalna ilość znaków to 150.'

    const errorCount = Object.values(errors).length;
    if (errorCount)
        errors.general = `❌ Popraw zaznaczone pola${errorCount}, aby wykonać rezerwację.`;

    return errors;
}

function isDateValid(dateString, timeString) {
    if (!dateString || !timeString)
        return false;

    const chosen = Temporal.PlainDateTime.from(`${dateString}T${timeString}`);
    const earliestPossibleDate = Temporal.Now.plainDateTimeISO().add({hours: MIN_RESERVATION_TIME_AHEAD});
    return Temporal.PlainDateTime.compare(chosen, earliestPossibleDate)
}

function isPhoneValid(phone) {
    return /^\d{3} ?\d{3} ?\d{3}$/.test(phone);
}

function isNameValid(name) {
    return /^\p{L}+([ -]\p{L}+)+$/u.test(name);
}