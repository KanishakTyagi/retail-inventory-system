const express = require('express');
const router = express.Router();
const {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts,
    filterByCategory
} = require('../controllers/productController');

router.post('/', createProduct);

router.get('/', getAllProducts);

router.get('/search', searchProducts);

router.get('/category', filterByCategory);

router.get('/:id', getProductById);

router.put('/:id', updateProduct);

router.delete('/:id', deleteProduct);

module.exports = router;
