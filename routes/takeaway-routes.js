import express from 'express';
import {menu, sizes} from "../config/menu.js";
import {openHoursIntervals} from "../config/open-hours.js";
import {findTakeawayOrder} from "../services/takeaway-service.js";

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

router.get('/:id', async (req, res) => {
    const order = await findTakeawayOrder(req.params.id);
    res.render('takeaway-confirmation', {order});
})

export default router;