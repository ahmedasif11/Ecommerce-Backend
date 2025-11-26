# Voucher & Promotion Management API

A comprehensive RESTful API backend system built with Node.js, Express.js, and TypeScript for managing vouchers, promotions, and orders with advanced discount application logic.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technical Stack](#technical-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Business Logic & Rules](#business-logic--rules)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)
- [Code Quality & Architecture](#code-quality--architecture)

## Overview

This API provides a complete solution for managing vouchers and promotions in an e-commerce system. It implements all business rules for discount application, including validation, usage limits, expiration checks, and maximum discount caps.

## Features

### ✅ Voucher Management System
- Create vouchers with auto-generated or custom codes
- Retrieve available vouchers with filtering options
- Update existing vouchers
- Delete vouchers
- Automatic code generation (format: `VCH-XXXXXX`)

### ✅ Promotion Management System
- Create promotions with eligibility criteria (products/categories)
- Retrieve available promotions
- Update existing promotions
- Delete promotions
- Automatic code generation (format: `PRM-XXXXXX`)

### ✅ Order Processing with Discount Application
- Apply vouchers to orders with full validation
- Apply promotions to orders with eligibility checking
- Apply both vouchers and promotions simultaneously
- Automatic discount calculation
- Business rule enforcement

### ✅ Additional Features
- Rate limiting (100 requests per 15 minutes)
- Comprehensive error handling
- Input validation with express-validator
- Swagger/OpenAPI documentation
- Unit and integration tests
- MVC architecture pattern

## Technical Stack

- **Runtime**: Node.js (v16+)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Validation**: express-validator
- **Documentation**: Swagger/OpenAPI (swagger-jsdoc, swagger-ui-express)
- **Testing**: Jest, Supertest
- **Security**: Helmet, CORS, express-rate-limit
- **Development**: nodemon, ts-node

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts          # MongoDB connection configuration
│   │   └── swagger.ts           # Swagger/OpenAPI configuration
│   ├── controllers/
│   │   ├── voucher.controller.ts
│   │   ├── promotion.controller.ts
│   │   └── order.controller.ts
│   ├── middleware/
│   │   ├── errorHandler.ts      # Global error handling middleware
│   │   └── validator.ts         # Request validation middleware
│   ├── models/
│   │   ├── Voucher.ts
│   │   ├── Promotion.ts
│   │   ├── Order.ts
│   │   ├── Product.ts
│   │   ├── Category.ts
│   │   └── index.ts
│   ├── repositories/
│   │   ├── base.repository.ts   # Base repository with common CRUD operations
│   │   ├── voucher.repository.ts # Voucher data access layer
│   │   ├── promotion.repository.ts # Promotion data access layer
│   │   ├── order.repository.ts  # Order data access layer
│   │   └── index.ts
│   ├── builders/
│   │   ├── voucher.builder.ts   # Builder pattern for voucher creation
│   │   ├── promotion.builder.ts # Builder pattern for promotion creation
│   │   ├── order.builder.ts     # Builder pattern for order creation
│   │   ├── query.builder.ts     # Builder pattern for query construction
│   │   └── index.ts
│   ├── routes/
│   │   ├── voucher.routes.ts
│   │   ├── promotion.routes.ts
│   │   ├── order.routes.ts
│   │   └── index.ts
│   ├── services/
│   │   ├── voucher.service.ts   # Voucher business logic
│   │   ├── promotion.service.ts  # Promotion business logic
│   │   └── order.service.ts      # Order & discount application logic
│   ├── tests/
│   │   ├── voucher.service.test.ts
│   │   └── order.service.test.ts
│   ├── types/
│   │   └── index.ts              # TypeScript type definitions
│   └── server.ts                 # Application entry point
├── dist/                         # Compiled JavaScript (generated)
├── .env.example                  # Environment variables template
├── .gitignore
├── jest.config.js
├── nodemon.json
├── package.json
├── postman-collection.json       # Postman collection for API testing
├── tsconfig.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas account)

### Database Seeding

To populate the database with sample data for testing and demonstrations:

```bash
npm run seed
```

This will create:
- **12 Categories** (Electronics, Clothing, Home & Garden, etc.)
- **30 Products** across various categories
- **12 Vouchers** (8 active, 2 inactive, 2 expired)
- **12 Promotions** (with various eligibility criteria)
- **15 Sample Orders** (with and without discounts)

**Note**: Running the seed script will **delete all existing data** and replace it with fresh sample data.
- npm or yarn package manager

### Step 1: Clone Repository

```bash
git clone <repository-url>
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Environment Configuration

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
API_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/ecommerce
```

**For MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce?retryWrites=true&w=majority
```

### Step 4: Build Project

```bash
npm run build
```

### Step 5: Run Application

**Development Mode:**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Endpoints

### Voucher Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/vouchers` | Create a new voucher |
| GET | `/api/vouchers` | Get all vouchers (optional: `?isActive=true`) |
| GET | `/api/vouchers/:id` | Get voucher by ID |
| PUT | `/api/vouchers/:id` | Update a voucher |
| DELETE | `/api/vouchers/:id` | Delete a voucher |

### Promotion Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/promotions` | Create a new promotion |
| GET | `/api/promotions` | Get all promotions (optional: `?isActive=true`) |
| GET | `/api/promotions/:id` | Get promotion by ID |
| PUT | `/api/promotions/:id` | Update a promotion |
| DELETE | `/api/promotions/:id` | Delete a promotion |

### Order Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders/apply-discount` | Create order with applied vouchers/promotions |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/user/:userId` | Get orders for a specific user |
| GET | `/api/orders/:id` | Get order by ID |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |

## Database Schema

### Voucher Schema

```typescript
{
  code: String (unique, required),
  discountType: String (enum: ['percentage', 'fixed'], required),
  discountValue: Number (required),
  expirationDate: Date (required),
  usageLimit: Number (required),
  usedCount: Number (default: 0),
  minOrderValue: Number (default: 0),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `code` (unique)
- `expirationDate`
- `isActive`

### Promotion Schema

```typescript
{
  code: String (unique, required),
  eligibleCategories: [ObjectId] (ref: 'Category'),
  eligibleItems: [ObjectId] (ref: 'Product'),
  discountType: String (enum: ['percentage', 'fixed'], required),
  discountValue: Number (required),
  expirationDate: Date (required),
  usageLimit: Number (required),
  usedCount: Number (default: 0),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `code` (unique)
- `eligibleCategories`
- `eligibleItems`

### Order Schema

```typescript
{
  userId: ObjectId (required),
  items: [{
    productId: ObjectId (ref: 'Product', required),
    category: String (required),
    price: Number (required),
    quantity: Number (required)
  }],
  totalAmount: Number (required),
  discountApplied: Number (default: 0),
  finalAmount: Number,
  appliedVoucher: {
    voucherId: ObjectId (ref: 'Voucher'),
    code: String,
    discountAmount: Number
  },
  appliedPromotions: [{
    promotionId: ObjectId (ref: 'Promotion'),
    code: String,
    discountAmount: Number
  }],
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `userId`
- `appliedVoucher.voucherId`
- `appliedPromotions.promotionId`

## Business Logic & Rules

### Voucher Validation Rules

1. **Active Status**: Voucher must be active (`isActive: true`)
2. **Expiration Check**: Voucher must not be expired (`expirationDate > currentDate`)
3. **Usage Limit**: Voucher usage count must be less than usage limit (`usedCount < usageLimit`)
4. **Minimum Order Value**: Order total must meet minimum order value requirement (`orderTotal >= minOrderValue`)

### Promotion Validation Rules

1. **Active Status**: Promotion must be active (`isActive: true`)
2. **Expiration Check**: Promotion must not be expired (`expirationDate > currentDate`)
3. **Usage Limit**: Promotion usage count must be less than usage limit (`usedCount < usageLimit`)
4. **Eligibility Check**: Order must contain eligible products or categories (if specified)

### Discount Application Rules

1. **Maximum Discount Cap**: Total discount cannot exceed 50% of order total
2. **Duplicate Prevention**: Same voucher/promotion cannot be used twice in one order
3. **Promotion Duplicates**: Duplicate promotion codes are not allowed in one order
4. **Sequential Application**: Discounts are applied sequentially (voucher first, then promotions)
5. **Eligible Items Only**: Promotions only apply to eligible products/categories

### Discount Calculation

- **Percentage Discount**: `discountAmount = (orderTotal * discountValue) / 100` (capped at 50%)
- **Fixed Discount**: `discountAmount = discountValue` (capped at order total)
- **Final Amount**: `finalAmount = totalAmount - discountApplied`

## API Documentation

### Swagger/OpenAPI Documentation

Interactive API documentation is available at:
```
http://localhost:3000/api-docs
```

The Swagger UI provides:
- Complete endpoint documentation
- Request/response schemas
- Try-it-out functionality
- Example requests and responses

### Postman Collection

A Postman collection is included (`postman-collection.json`) for easy API testing:

1. Import `postman-collection.json` into Postman
2. Set environment variable `baseUrl` to `http://localhost:3000`
3. Start testing all endpoints

## Testing

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Coverage

- Unit tests for voucher service
- Unit tests for order service
- Integration tests for discount application
- Validation tests for business rules

## Deployment

### Deployment to Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure build settings:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
4. Add environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas connection string
   - `NODE_ENV`: `production`
   - `PORT`: (auto-set by Render)
5. Deploy

### Deployment to Heroku

1. Install Heroku CLI and login:
   ```bash
   heroku login
   ```

2. Create Heroku app:
   ```bash
   heroku create your-app-name
   ```

3. Set environment variables:
   ```bash
   heroku config:set MONGODB_URI=your-mongodb-uri
   heroku config:set NODE_ENV=production
   ```

4. Deploy:
   ```bash
   git push heroku main
   ```

### MongoDB Atlas Setup

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create database user with read/write permissions
4. Whitelist IP address (use `0.0.0.0/0` for development)
5. Get connection string and add to environment variables

## Code Quality & Architecture

### Design Patterns

- **MVC Architecture**: Separation of concerns with Models, Views (Controllers), and Services
- **Repository Pattern**: Data access layer abstraction for database operations
  - `BaseRepository`: Common CRUD operations
  - `VoucherRepository`: Voucher-specific database operations
  - `PromotionRepository`: Promotion-specific database operations
  - `OrderRepository`: Order-specific database operations
- **Builder Pattern**: Fluent interface for constructing complex objects
  - `VoucherBuilder`: Build voucher DTOs
  - `PromotionBuilder`: Build promotion DTOs
  - `OrderBuilder`: Build order DTOs
  - `QueryBuilder`: Build database queries
- **Service Layer Pattern**: Business logic separated from controllers and repositories
- **Middleware Pattern**: Request validation and error handling

### Code Organization

- **Modular Structure**: Clear separation of concerns
- **Repository Layer**: Database operations abstracted from business logic
- **Builder Pattern**: Fluent API for complex object construction
- **Type Safety**: Full TypeScript implementation
- **Error Handling**: Centralized error handling middleware
- **Validation**: Request validation using express-validator
- **Documentation**: JSDoc comments for Swagger generation

### Architecture Layers

1. **Controllers**: Handle HTTP requests/responses
2. **Services**: Contain business logic and orchestration
3. **Repositories**: Handle all database interactions
4. **Builders**: Construct complex objects with fluent API
5. **Models**: Define data structures and schemas

### Best Practices

- ✅ Clean, readable code
- ✅ Consistent naming conventions
- ✅ Proper error handling
- ✅ Input validation
- ✅ Security measures (Helmet, CORS, Rate Limiting)
- ✅ Environment-based configuration
- ✅ Database indexing for performance
- ✅ Comprehensive testing

## Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port number | 3000 | No |
| `NODE_ENV` | Environment (development/production) | development | No |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/ecommerce | Yes |
| `API_URL` | Base API URL for Swagger docs | http://localhost:3000 | No |

## Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

## Rate Limiting

API requests are rate-limited to **100 requests per 15 minutes** per IP address to prevent abuse and ensure fair usage.

## Example Requests

### Create Voucher

```bash
POST /api/vouchers
Content-Type: application/json

{
  "discountType": "percentage",
  "discountValue": 10,
  "expirationDate": "2025-12-31T23:59:59.000Z",
  "usageLimit": 100,
  "minOrderValue": 50
}
```

### Create Promotion

```bash
POST /api/promotions
Content-Type: application/json

{
  "discountType": "fixed",
  "discountValue": 20,
  "expirationDate": "2025-12-31T23:59:59.000Z",
  "usageLimit": 50,
  "eligibleItems": ["507f1f77bcf86cd799439012"]
}
```

### Apply Discounts to Order

```bash
POST /api/orders/apply-discount
Content-Type: application/json

{
  "userId": "507f1f77bcf86cd799439011",
  "items": [
    {
      "productId": "507f1f77bcf86cd799439012",
      "category": "507f1f77bcf86cd799439013",
      "price": 100,
      "quantity": 2
    }
  ],
  "voucherCode": "VCH-ABC123",
  "promotionCodes": ["PRM-XYZ789"]
}
```

## Assessment Requirements Compliance

### ✅ Requirements Met

1. **Voucher Management System** ✅
   - Create API with all required fields
   - Retrieve available vouchers
   - Update/delete existing vouchers

2. **Promotion Management System** ✅
   - Create API with eligibility criteria
   - Retrieve available promotions
   - Update/delete existing promotions

3. **Apply Vouchers and Promotions** ✅
   - API to apply discounts to orders
   - Full validation (expiration, usage limits, eligibility)
   - Discount calculation and application

4. **Additional Logic** ✅
   - Duplicate prevention
   - Maximum discount cap (50%)
   - Eligibility validation
   - Minimum order value enforcement

5. **Database Design** ✅
   - MongoDB schema with proper relationships
   - Indexes for performance
   - Referential integrity

6. **Deployment Requirements** ✅
   - Ready for deployment (Render, Heroku, Vercel)
   - MongoDB Atlas compatible
   - Swagger/OpenAPI documentation
   - Postman collection included

### ✅ Bonus Features Implemented

- ✅ Rate limiting for API calls
- ✅ Unit and integration tests
- ✅ Comprehensive error handling
- ✅ Professional API documentation

## License

ISC

---

**Built for Backend Developer Assessment**
