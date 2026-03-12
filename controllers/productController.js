const Product = require('../models/Product');

const createProduct = async (req, res) => {
    try {
        // Basic input validation
        const { productName, productCode, supplierName, unitPrice, quantityInStock } = req.body;
        
        if (!productName || !productCode || !supplierName || unitPrice === undefined || quantityInStock === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Required fields: productName, productCode, supplierName, unitPrice, quantityInStock'
            });
        }
        
        if (unitPrice <= 0 || quantityInStock < 0) {
            return res.status(400).json({
                success: false,
                message: 'Unit price must be positive and quantity cannot be negative'
            });
        }
        
        const product = new Product(req.body);
        await product.save();
        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        
        const products = await Product.find()
            .limit(limit)
            .skip(skip)
            .sort({ createdAt: -1 });
            
        const total = await Product.countDocuments();
        
        res.status(200).json({
            success: true,
            message: 'Products retrieved successfully',
            data: products,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalProducts: total,
                hasNext: page < Math.ceil(total / limit),
                hasPrev: page > 1
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Product retrieved successfully',
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Product deleted successfully',
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const searchProducts = async (req, res) => {
    try {
        const { name } = req.query;
        if (!name) {
            return res.status(400).json({
                success: false,
                message: 'Search name parameter is required'
            });
        }
        
        // Sanitize input - remove special regex characters
        const sanitizedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').trim();
        
        if (sanitizedName.length < 2) {
            return res.status(400).json({
                success: false,
                message: 'Search term must be at least 2 characters'
            });
        }
        
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        
        const products = await Product.find({
            productName: { $regex: sanitizedName, $options: 'i' }
        })
        .limit(limit)
        .skip(skip)
        .sort({ createdAt: -1 });
        
        const total = await Product.countDocuments({
            productName: { $regex: sanitizedName, $options: 'i' }
        });
        
        res.status(200).json({
            success: true,
            message: `Found ${total} products matching "${name}"`,
            data: products,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalResults: total,
                searchQuery: name
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const filterByCategory = async (req, res) => {
    try {
        const { cat } = req.query;
        if (!cat) {
            return res.status(400).json({
                success: false,
                message: 'Category parameter is required'
            });
        }
        
        // Validate category
        const validCategories = ['Electronics', 'Clothing', 'Food', 'Furniture', 'Other'];
        if (!validCategories.includes(cat)) {
            return res.status(400).json({
                success: false,
                message: `Invalid category. Valid categories: ${validCategories.join(', ')}`
            });
        }
        
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        
        const products = await Product.find({ category: cat })
            .limit(limit)
            .skip(skip)
            .sort({ createdAt: -1 });
        
        const total = await Product.countDocuments({ category: cat });
        
        res.status(200).json({
            success: true,
            message: `Found ${total} products in ${cat} category`,
            data: products,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(total / limit),
                totalResults: total,
                category: cat
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts,
    filterByCategory
};
