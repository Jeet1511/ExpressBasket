# ExpressBasket

![ExpressBasket landing page](./docs/portfolio-preview.webp)

ExpressBasket connects a grocery storefront with inventory, order administration, and a delivery-partner workspace. The storefront reads products and categories from the backend. It exposes separate routes for the shopper, administrator, and delivery teams.

| Workflow | Entry point |
| --- | --- |
| Browse, search, and build a basket | `/` or `/store` |
| Manage catalog and orders | `/admin` |
| Work through assigned deliveries | `/partner` |

## Run locally

Install Node.js and start MongoDB. In `server/.env`, set `PORT=5000`, `MONGODB_URI` to your development database, and `ALLOWED_ORIGIN=http://localhost:5173`. Supply the server credentials for any protected workflows you intend to exercise. External email, map, and deployment integrations have their own configuration.

```sh
npm ci
npm ci --prefix server
npm start
```

Open the Vite URL shown in the terminal. The store shows an empty catalog when the connected database has no products. A failed request shows a retry action on the home page.

The frontend uses React and Vite. The backend uses Express and MongoDB, with Socket.IO for updates. Product data is supplied by the API. The home page’s grocery photograph is illustrative.
