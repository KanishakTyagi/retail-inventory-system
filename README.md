# Retail Inventory Management System

A comprehensive web-based backend API for managing retail store inventory and products using Node.js, Express, and MongoDB.

## Features

- Add new products to the store
- View all available products
- Update product details
- Delete products from inventory
- Search products by product name
- Filter products by category
- Automatic status management based on stock levels
- Comprehensive error handling and validation

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Environment Management**: dotenv
- **Development**: nodemon

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd retail-inventory-system
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with the following variables:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/retail_inventory
```

4. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Product Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/products` | Add a new product |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| PUT | `/products/:id` | Update product details |
| DELETE | `/products/:id` | Delete a product |
| GET | `/products/search?name=xyz` | Search product by name |
| GET | `/products/category?cat=xyz` | Filter by category |

### Product Schema

Each product contains the following fields:

```json
{
  "productName": "string (required)",
  "productCode": "string (required, unique)",
  "category": "Electronics|Clothing|Food|Furniture|Other",
  "supplierName": "string (required)",
  "quantityInStock": "number (>= 0)",
  "reorderLevel": "number (> 0)",
  "unitPrice": "number (> 0)",
  "manufactureDate": "date (required)",
  "productType": "Perishable|Non-Perishable",
  "status": "Available|Out of Stock (auto-managed)"
}
```

## API Usage Examples

### Create a New Product
```bash
POST /products
Content-Type: application/json

{
  "productName": "Laptop",
  "productCode": "LAP001",
  "category": "Electronics",
  "supplierName": "Tech Supplier",
  "quantityInStock": 50,
  "reorderLevel": 10,
  "unitPrice": 999.99,
  "manufactureDate": "2024-01-15",
  "productType": "Non-Perishable"
}
```

### Get All Products
```bash
GET /products
```

### Search Products
```bash
GET /products/search?name=laptop
```

### Filter by Category
```bash
GET /products/category?cat=Electronics
```

### Update Product
```bash
PUT /products/:id
Content-Type: application/json

{
  "quantityInStock": 45,
  "unitPrice": 899.99
}
```

### Delete Product
```bash
DELETE /products/:id
```

## HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

## Error Handling

The API includes comprehensive error handling for:
- Validation errors
- Duplicate entries
- Invalid ID formats
- Database connection issues
- General server errors

## Project Structure

```
retail-inventory-system/
├── controllers/
│   └── productController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Product.js
├── routes/
│   └── products.js
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## Deployment

### GitHub
1. Initialize git repository:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <github-repo-url>
git push -u origin main
```

### Render
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard
3. Deploy the web service

## Environment Variables

- `PORT`: Server port (default: 3000)
- `MONGODB_URI`: MongoDB connection string

## Dependencies

- `express`: Web framework
- `mongoose`: MongoDB ODM
- `dotenv`: Environment variable management
- `cors`: Cross-Origin Resource Sharing
- `nodemon`: Development server (dev dependency)

## License

ISC
