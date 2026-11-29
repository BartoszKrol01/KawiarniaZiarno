import {MIN_RESERVATION_TIME_AHEAD} from "../config/open-hours.js";
import {JsonRepository} from "../repositories/JsonRepository.js";

const reservationRepository = new JsonRepository('reservation');
await reservationRepository.init();

export function validateReservation(data) {
    const errors = {};
    if (!isNameValid(data.name?.trim()))
        errors.name = '❌ Podaj imię i nazwisko (same litery, min. 2 słowa).';

    if (!isPhoneValid(data.phone?.trim()))
        errors.phone = '❌ Numer musi mieć 9 cyrf, np. 600 123 456.';

    if (!isDateValid(data.date, data.time))
        errors.date = '❌ Wybierz prawidłową przyszłą datę z co najmniej godzinnym wyprzedzeniem';

    if (!data.people || data.people < 1 || data.people > 8)
        errors.people = '❌ Stolik pomieści od 1 do 8 osób.';

    if (data.note?.trim().length > 150)
        errors.note = '❌ Maksymalna ilość znaków to 150.'

    const errorCount = Object.values(errors).length;
    if (errorCount)
        errors.general = `❌ Popraw zaznaczone pola${errorCount}, aby wykonać rezerwację.`;

    return errors;
}

export async function createNewReservation(request) {
    const reservation = {
        name: request.name,
        location: request.location,
        date: request.date,
        time: request.time,
        numberOfPeople: request.people,
        phone: request.phone,
        note: request.note,
    }
    await reservationRepository.save(reservation);
}

export function findAllReservations() {
    return reservationRepository.findAll();
}

function isDateValid(dateText, timeText) {
    if (!dateText || !timeText)
        return false;

    const chosen = Temporal.PlainDateTime.from(`${dateText}T${timeText}`);
    const earliestPossibleDate = Temporal.Now.plainDateTimeISO().add({hours: MIN_RESERVATION_TIME_AHEAD});
    return Temporal.PlainDateTime.compare(chosen, earliestPossibleDate)
}

function isPhoneValid(phone) {
    return /^\d{3} ?\d{3} ?\d{3}$/.test(phone);
}

function isNameValid(name) {
    return /^\p{L}+([ -]\p{L}+)+$/u.test(name);
}