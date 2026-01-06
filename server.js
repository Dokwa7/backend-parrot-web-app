const express = require('express');
const cors = require('cors');
const db = require('./db'); 
const authRoutes = require('./routes/authRoutes'); // Imports your signup/login logic
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.send("API is running...")); // Keep for testing
app.use('/api/auth', authRoutes); // Link your new auth routes here
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Port setup
const PORT = 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT} 🚀`));