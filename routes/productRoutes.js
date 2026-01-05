const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
    const category = req.query.category;
    
    let sql = "SELECT * FROM products";
    let params = [];

    if (category) {
        sql = "SELECT * FROM products WHERE category = ?";
        params = [category];
    }

    db.query(sql, params, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results); // This sends the data back to React
    });
});

router.get('/:id', (req, res) => {
    const productId = req.params.id;
    const sql = "SELECT * FROM products WHERE id = ?";

    db.query(sql, [productId], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length === 0) return res.status(404).json({ message: "Product not found" });
        
        res.json(result[0]); // Return only the single product object
    });
});

module.exports = router;