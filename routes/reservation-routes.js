import express from 'express';
import {validateReservation, createNewReservation, findAllReservations} from "../services/reservation-service.js";
import {openHoursIntervals} from "../config/open-hours.js";
import {links} from "../config/links.js";
import {locations} from "../config/location.js";

const router = express.Router();

router.use((req, res, next) => {
    res.locals.hourSlots = openHoursIntervals(30);
    res.locals.locations = locations;
    next();
})

router.get('/', (req, res) => {
    res.render('reservation', {errors: {}, values: {}});
})

router.get('/list', (req, res) => {
    res.render('reservation-list', {reservations: findAllReservations()});
});

router.post('/', async (req, res) => {
    const errors = validateReservation(req.body);

    if (Object.keys(errors).length)
        return res.status(400).render('reservation',
            {errors, values: req.body});

    await createNewReservation(req.body);

    res.redirect(links.res_list.href)
});

export default router;