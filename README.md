# Mini Product API

A simple CRUD RESTful API for managing products using Express.js and Prisma.

## Prerequisites
- Node.js installed
- Package manager (npm or pnpm)
- Database configured via Prisma (e.g., PostgreSQL, MySQL, MongoDB, SQLite)

## Setup Instructions

**1. Install Dependencies**

```bash
npm install 
# or pnpm install
```

**2. Environment Variables**

Create a `.env` file in the root directory and add your settings:

```env
PORT=5000
DATABASE_URL="your-database-connection-string"
```

**3. Database Setup (Prisma)**

Generate the Prisma client and sync your database schema:

```bash
npx prisma generate
npx prisma db push
```

**4. Run the Application**

Start the development server:

```bash
npm run dev
```

The server should start on `http://localhost:5000`.

---

## API Endpoints

**Base URL:** `/api/products`

### 1. Get All Products
- **Method:** `GET`
- **URL:** `/api/products`
- **Description:** Returns a list of all available products.

### 2. Get Product By ID
- **Method:** `GET`
- **URL:** `/api/products/:id`
- **Description:** Returns a single product that matches the given ID.

### 3. Create a New Product
- **Method:** `POST`
- **URL:** `/api/products`
- **Description:** Add a new product to the database.
- **Body (`JSON`):**
```json
{
  "name": "Product Name",
  "price": 100,
  "stock": 50
}
```

### 4. Update a Product
- **Method:** `PUT`
- **URL:** `/api/products/:id`
- **Description:** Update an existing product.
- **Body (`JSON`):**
```json
{
  "name": "Updated Name",
  "price": 150,
  "stock": 60
}
```

### 5. Delete a Product
- **Method:** `DELETE`
- **URL:** `/api/products/:id`
- **Description:** Remove a product by ID.
