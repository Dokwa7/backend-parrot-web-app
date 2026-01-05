const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/checkout', (req, res) => {
    const { name, email, address, city, total, cartItems } = req.body;
    
    // We convert the cart array to a string to save it in the TEXT column
    const itemsJson = JSON.stringify(cartItems);

    const sql = "INSERT INTO orders (customer_name, email, address, city, total_amount, items_json) VALUES (?, ?, ?, ?, ?, ?)";
    const values = [name, email, address, city, total, itemsJson];

    db.query(sql, values, (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Order placed successfully!", orderId: result.insertId });
    });
});

module.exports = router;