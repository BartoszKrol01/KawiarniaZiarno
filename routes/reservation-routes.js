import express from 'express';
import {validateReservation} from "../services/reservation-service.js";
import {openHours30MinInterval} from "../config/open-hours.js";
import {links} from "../config/links.js";

const router = express.Router();

router.get('/', (req, res) => {
    res.render('reservation', {hourSlots: openHours30MinInterval(), errors: {}, values: {}});
})

router.get('/list', (req, res) => {
    res.render('reservation-list', {});
});

router.post('/', (req, res) => {
    const errors = validateReservation(req.body);

    if (Object.keys(errors).length)
        return res.status(400).render('reservation',
            {hourSlots: openHours30MinInterval(), errors, values: req.body});

    res.redirect(links.res_list.href)
});

export default router;