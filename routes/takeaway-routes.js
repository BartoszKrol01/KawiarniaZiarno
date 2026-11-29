import express from 'express';
import {menu, sizes} from "../config/menu.js";
import {openHoursIntervals} from "../config/open-hours.js";
import {createNewTakeawayOrder, findTakeawayOrder, validateTakeawayOrder} from "../services/takeaway-service.js";
import {links} from "../config/links.js";

const router = express.Router();

router.use((req, res, next) => {
    res.locals.menu = menu;
    res.locals.sizes = sizes;
    res.locals.hourSlots = openHoursIntervals(15);
    next();
})

router.get('/', (req, res) => {
    res.render('takeaway', {errors: {}, values: {}});
});

router.post('/', async (req, res) => {
    const errors = validateTakeawayOrder(req.body);

    if (Object.keys(errors).length)
        return res.status(400).render('takeaway',
            {errors, values: req.body});
    const savedTakeawayOrder = await createNewTakeawayOrder(req.body);
    console.log(savedTakeawayOrder);
    res.redirect(`${links.takeaway.href}/${savedTakeawayOrder.id}`);
})

router.get('/:id', async (req, res) => {
    const order = await findTakeawayOrder(req.params.id);
    res.render('takeaway-confirmation', {order});
})

export default router;