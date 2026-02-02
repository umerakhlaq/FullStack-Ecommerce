const express = require('express');
const router = express.Router();
const { Order } = require('../model/orders');
const { AuthMiddleware } = require('../middleware/auth');

// Create a new order
router.post('/create', AuthMiddleware, async (req, res) => {
    try {
        const { items, totalAmount, shippingAddress } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: "No items in the collection." });
        }

        const order = new Order({
            buyerId: req.user._id,
            items: items.map(item => ({
                productId: item._id,
                adminId: item.userId,
                quantity: item.quantity,
                price: item.price
            })),
            totalAmount,
            shippingAddress,
            status: 'pending'
        });

        await order.save();
        res.status(201).json({ message: "Order placed successfully! The guild will process your request.", order });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to place the order in the scrolls.", error: err.message });
    }
});

// Get user's orders
router.get('/my-orders', AuthMiddleware, async (req, res) => {
    try {
        const orders = await Order.find({ buyerId: req.user._id }).populate('items.productId').sort({ createdAt: -1 });
        res.status(200).json({ orders });
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch your collection logs." });
    }
});

module.exports = router;
