# Lab Final - Crumble on Express and MongoDB

- **Name:** Ayshum Kashif
- **Roll number:** FA24-BCS-161
- **N** = 61, **P** = 9 (products seeded), **S** = 5 (per page), **L** = 3 (low stock limit)

## How to run

1. Copy `.env.example` to `.env` and set:
   - `MONGO_URI` - MongoDB connection string
   - `ADMIN_PASSWORD` - admin login password
   - `SESSION_SECRET` - any long random text
   - `PORT` - optional, 3000 by default
2. `npm install`
3. `npm run seed`
4. `npm start`

## Routes

| Route | What it does |
|---|---|
| `GET /` | Home page with search, category, sort and pages |
| `GET /products/:id` | One product |
| `GET /admin/login` | Login form |
| `POST /admin/login` | Checks the password |
| `POST /admin/logout` | Destroys the session |
| `GET /admin/products` | Product table |
| `GET /admin/products/new` | Empty product form |
| `POST /admin/products` | Creates a product |
| `GET /admin/products/:id/edit` | Edit form |
| `POST /admin/products/:id` | Updates a product |
| `POST /admin/products/:id/delete` | Deletes a product |

## Files changed

- Added: `app.js`, `config.js`, `seed.js`, `package.json`, `package-lock.json`, `.gitignore`, `.env.example`
- Added: `models/Product.js`, `routes/shop.js`, `routes/admin.js`, `middleware/requireAdmin.js`
- Added: `views/index.ejs`, `views/product.ejs`, `views/404.ejs`, `views/500.ejs`
- Added: `views/partials/header.ejs`, `footer.ejs`, `card.ejs`
- Added: `views/admin/login.ejs`, `list.ejs`, `form.ejs`
- Moved: `css/` and `images/` into `public/`
- Removed: `index.html`, `product.html` (now EJS views)

## AI tools used

- Claude
