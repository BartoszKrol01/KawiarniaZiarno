import express from 'express';
import {menu} from "../config/menu.js";
import {openHoursIntervals} from "../config/open-hours.js";
import {validateTakeawayOrder} from "../services/takeaway-service.js";
import {links} from "../config/links.js";

const router = express.Router();

router.get('/', (req, res) => {
    res.render('takeaway', {menu, hourSlots: openHoursIntervals(15)});
});

router.post('/', (req, res) => {
    const errors = validateTakeawayOrder(req.body);

    if (Object.keys(errors).length)
        return res.status(400).render('takeaway',
            {menu, hourSlots: openHoursIntervals(15), errors, values: req.body});

    res.redirect(links.takeaway_confirmation.href)
})

export default router;