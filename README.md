# Digitechsied: Phase 1 frontend

React storefront and admin panel for robotics and electronics components (Pune).
The business is in Shivajinagar, Pune. Name and address are set in `src/config.js`.

## Run
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production files in dist/

When hosting `dist/`, send all unknown paths to `index.html` (needed for React Router).

## Demo admin
`/admin/login`: `admin@demo.local` / `demo123`
To change, copy `.env.example` to `.env`. This is **not security**: the values are in the browser
bundle and the route guard can be bypassed. Remove the credentials box before any public use.

## Features
- Home, products, categories, product details, cart, checkout, confirmation, about, contact, account
- Search (name, category, keywords, description), category/price/availability filters, price and newest sort
- Cart limited to stock, saved across refreshes
- Checkout validation, order ID, confirmation (demo only: nothing is sent, no payment)
- Admin: dashboard, add/edit/delete products, price/stock/availability/specs/images, order statuses, customers
- Stock is reserved when an order is placed and returned if the order is rejected
- Responsive layout, image fallback, empty and error states

## Structure
    src/
      config.js      business name, contacts, social links, hero photo
      data/          seed products, categories, orders (empty)
      services/      storage, product, category, order, customer, auth
      context/       Product, Cart, Auth, Order
      components/    shared UI (navbar, cards, cart item, admin sidebar...)
      pages/         customer pages
      admin/         admin pages and product form
      utils/         currency, order ID, validators, availability
      styles/        variables, global, components
    public/images/   parts/ (illustrations), products/ (your photos)

## Where data lives
Seed data is in `src/data/`. On first change it is saved to the browser's LocalStorage
(`dt.v1.products`, `dt.v1.orders`, `dt.v1.cart`, `dt.v1.customer`). The admin session is in sessionStorage.

- Admin changes are visible **only in that browser**. Other visitors still see the seed data.
- After editing seed files, clear the site's LocalStorage to see the changes.

## Phase 2: Node.js, Express, MongoDB
Components use only the contexts, which call the services. Rewrite the service bodies with `fetch`:

| Service method | API |
|---|---|
| getAllProducts / getProductById | GET /api/products, /api/products/:id |
| addProduct / updateProduct / deleteProduct | POST, PUT, DELETE /api/products |
| getAllCategories | GET /api/categories |
| createOrder / getAllOrders / getOrderById | POST, GET /api/orders |
| updateOrderStatus | PATCH /api/orders/:id/status |
| getAllCustomers | GET /api/customers |
| loginAdmin / loginCustomer | POST /api/auth/login, /register |

Example:

    async getAllProducts() {
      const res = await fetch('/api/products', { credentials: 'include' });
      if (!res.ok) throw new Error('Could not load products.');
      return res.json();
    }

Map MongoDB `_id` to `id` in the API responses.

Small context changes will also be needed:
- Load orders and customers only for a signed-in admin (today they load for everyone).
- Customer order history needs its own endpoint, such as GET /api/orders/mine.
- `getAdmin` / `getCustomer` are synchronous; replace with a session check such as GET /api/auth/me.
- Add an admin dashboard endpoint if the totals become too large to compute in the browser.

The server must handle: password hashing and JWT (httpOnly cookie), admin authorisation on every
admin route, price and total calculation, atomic stock updates, input validation, rate limiting,
and image uploads. Add a payment gateway only with server-side order creation and signature verification.

## Before launch
- Replace illustrations and placeholders with photos of the actual items you sell
- Confirm every price, stock figure and specification
- Add phone, email, address, hours and social links; set `showDemoNotice: false` only once orders really work
- Add delivery charges, and privacy, returns and terms pages
- Check the business name for trademark and domain availability

## Credits
Part illustrations are from `@wokwi/elements` (MIT; licence in `public/images/parts/`).
Board names and logos belong to their owners; replace these drawings with your own photos for launch.
Font: IBM Plex Sans. Icons: Lucide.
