# Crumble Server (Assignment 4)

Backend for the Crumble site. Built with Node.js, Express and MongoDB (Mongoose).

## Database
MongoDB. The database name is `crumble`. It must be running before the server starts.
Local address: mongodb://127.0.0.1:27017/crumble

## How to run
1. Open a terminal in the `server` folder
2. Run `npm install`
3. Make a file called `.env` with:
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/crumble
   JWT_SECRET=any_secret_text
4. Run `node seed.js` once (it adds the 10 products to the database)
5. Run `npm start`
6. The API is now at http://localhost:3000

## API routes
- GET /api/products - all products
- GET /api/products/:id - one product
- POST /api/auth/register - make an account
- POST /api/auth/login - log in, gives a token
- POST /api/orders - place an order (login needed, send the token as "Authorization: Bearer <token>")

## Middleware
- logger.js - prints every request
- auth.js - checks the token