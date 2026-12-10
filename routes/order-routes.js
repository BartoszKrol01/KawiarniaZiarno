import express from 'express';
import {menu, sizes} from "../config/menu.js";
import {openHoursIntervals} from "../config/open-hours.js";
import {findOrder} from "../services/order-service.js";
import {orderStatus} from "../config/order.js";

const router = express.Router();

router.use((req, res, next) => {
    res.locals.menu = menu;
    res.locals.sizes = sizes;
    res.locals.hourSlots = openHoursIntervals(15);
    next();
})

router.get('/', (req, res) => {
    res.render('order', {errors: {}, values: {}});
});

router.get('/:id', async (req, res) => {
    const order = await findOrder(req.params.id);
    res.render('order-confirmation', {order, orderStatus});
})

export default router;