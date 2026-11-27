import express from 'express';
import {menu} from "../config/menu.js";
import {openHoursIntervals} from "../config/open-hours.js";
import {validateTakeawayOrder} from "../services/takeaway-service.js";
import {links} from "../config/links.js";

const router = express.Router();

router.get('/', (req, res) => {
    res.render('takeaway', {menu, hourSlots: openHoursIntervals(15), errors: {}, values: {}});
});

router.post('/', (req, res) => {
    const errors = validateTakeawayOrder(req.body);

    if (Object.keys(errors).length)
        return res.status(400).render('takeaway',
            {menu, hourSlots: openHoursIntervals(15), errors, values: req.body});
    res.redirect(links.takeaway_confirmation.href)
})

router.get('/confirmation', (req, res) => {
    res.render('takeaway-confirmation', {
        order: { //todo: fetch from repository
            id: 1,
            drink: {label: 'Latte', base_price: '13,00 zł', sum: '33,80 zł', price_per_piece: '16,90 zł'},
            size: {label: 'M', multiplier: 1.3},
            quantity: 2,
            extras: [
                {label: 'Syrop', sum: '4,00 zł'}
            ],
            time: '10:30',
            sum: '37,80 zł',
            charge: '28,92 zł',
            discounts: [
                {label: `Poranna promocja `, percent: '15', discount: '5,67 zł'},
                {label: `Kod KAWA-2026`, percent: '10', discount: '3,21 zł'}
            ]
        }
    });
})

export default router;