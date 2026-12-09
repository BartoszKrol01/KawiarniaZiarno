import express from "express";
import {createNewTakeawayOrder, validateTakeawayOrder} from "../services/takeaway-service.js";

const router = express.Router();

router.post('/orders', async (req, res) => {
    const errors = validateTakeawayOrder(req.body);

    if (Object.keys(errors).length)
        return res.status(400).json({errors});

    const newOrder = await createNewTakeawayOrder(req.body);
    res.status(201).json( {id: newOrder.id} );
})

export default router;