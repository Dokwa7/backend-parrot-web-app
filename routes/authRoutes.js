const express = require('express');
const router = express.Router();
const db = require('../db'); // Goes back one folder to find db.js

// SIGNUP ROUTE
router.post('/signup', (req, res) => {
    const { email, password } = req.body;

    const sql = "INSERT INTO users (email, password) VALUES (?, ?)";
    
    db.query(sql, [email, password], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ message: "User already exists!" });
            }
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({ message: "Success! User added to XAMPP." });
    });
});

module.exports = router;