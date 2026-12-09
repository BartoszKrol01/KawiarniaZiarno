import express from "express";
import {createOrder, validateOrder} from "../services/order-service.js";

const router = express.Router();

router.post('/orders', async (req, res) => {
    const errors = validateOrder(req.body);

    if (Object.keys(errors).length)
        return res.status(400).json({errors});

    const newOrder = await createOrder(req.body);
    res.status(201).json( {id: newOrder.id} );
})

export default router;