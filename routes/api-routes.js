import express from "express";
import {createOrder, findOrderStatus, validateOrder} from "../services/order-service.js";

const router = express.Router();

router.post('/orders', async (req, res) => {
    const errors = validateOrder(req.body);

    if (Object.keys(errors).length)
        return res.status(400).json({errors});

    const newOrder = await createOrder(req.body);
    res.status(201).json( {id: newOrder.id} );
})

router.get('/orders/status/:id', async (req, res) => {
    const orderStatus = findOrderStatus(req.params.id);
    res.status(200).json(orderStatus);
})

export default router;