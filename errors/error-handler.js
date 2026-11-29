import {ApplicationError} from "./ApplicationError.js";

export function handleNotFound(req, res, next) {
    throw new ApplicationError(404, 'Nie znaleźliśmy tej strony', 'Zasób o podanym adresie nie istnieje.');
}

export function errorHandler(err, req, res, next) {
    const error = err instanceof ApplicationError
        ? {status: err.status, message: err.message, detail: err.detail}
        : {status: 500, message: 'Coś poszło nie tak', detail: 'Nie udało się zrealizować żądania. Spróbuj ponownie później.'};

    if (error.status >= 500)
        console.error(err);

    res.status(error.status).render('error', {error});
}
