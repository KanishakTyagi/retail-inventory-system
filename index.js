const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const productRoutes = require('./routes/products');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/retail_inventory')
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

app.use('/products', productRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Retail Inventory Management API',
        version: '1.0.0',
        endpoints: {
            products: '/products',
            search: '/products/search?name=productname',
            category: '/products/category?cat=categoryname',
            getById: '/products/:id'
        }
    });
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
