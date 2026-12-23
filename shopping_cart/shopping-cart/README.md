# ShopCart: React + Express

    React (port 5173)  -->  Express (port 5000)  -->  DummyJSON
       browser               API + cart               product data

The browser only ever talks to Express (in development, through Vite's `/api` proxy).

## Run it
You need Node.js 20.19+ or 22.12+ and an internet connection. Use two terminals.

    cd server
    npm install
    npm start          # http://localhost:5000

    cd client
    npm install
    npm run dev        # open http://localhost:5173

Tests (offline): `cd server && npm test`

## Folder structure

    server/src/
      server.js                  starts the server
      app.js                     middleware, routes, error handling
      httpError.js               error with a status code
      services/productService.js loads and searches DummyJSON products
      store/cartStore.js         cart rules and totals
      routes/products.js, cart.js
    client/src/
      main.jsx, App.jsx          entry point and page layout
      api.js                     all requests to Express
      context/CartContext.jsx    shared cart state
      components/                Header, SearchBar, ProductList, ProductCard,
                                 ProductModal, CartDrawer, CartItem,
                                 CartSummary, Toast

## API

| Method | Endpoint | Body | Result |
|---|---|---|---|
| GET | /products | | all products |
| GET | /products/:id | | one product |
| GET | /products/search?q=phone | | matching products |
| GET | /products/:id/image | | product picture (extra) |
| POST | /cart | `{"productId":1,"quantity":2}` | adds item |
| GET | /cart | | items and summary |
| PUT | /cart/:id | `{"quantity":3}` | sets quantity |
| DELETE | /cart/:id | | removes item |
| DELETE | /cart | | empties cart |
| GET | /cart/summary | | totals |

In `/cart/:id`, the id is the product id.

## Build it step by step

### Step 1: Set up the backend
    mkdir -p shopping-cart/server && cd shopping-cart/server
    npm init -y
    npm install express cors
Set `"type": "module"` and the scripts as in `server/package.json`.

### Step 2: Start Express
`app.js` creates the app, reads JSON bodies, mounts `/products` and `/cart`, and handles errors in one place. `server.js` only starts listening, so tests can load the app on their own port.

### Step 3: Use DummyJSON as the database
`productService.js` requests all products (`?limit=0`) and caches them for 5 minutes. Lookup and search run on that list.

### Step 4: Product routes
`/search` is declared before `/:id`, or Express would treat "search" as an id.

### Step 5: Cart logic
`cartStore.js` keeps items in a `Map`. It checks quantity against stock and takes prices from server data, so the browser cannot change a price. Summary: subtotal, minus each item's discount percentage, gives the total.

### Step 6: Cart routes
Every change returns the updated cart and summary.

### Step 7: Set up React
    cd .. && mkdir client && cd client
    npm init -y
    npm install react react-dom
    npm install -D vite @vitejs/plugin-react
Add `vite.config.js` (the proxy), `index.html` and `src/main.jsx`.

### Step 8: API layer and cart state
`api.js` holds every request. `CartContext.jsx` runs a cart action, then reloads the cart and summary so all components stay in step.

### Step 9: Components
`App` holds the search text, selected product and whether the cart is open. `ProductList` waits 300 ms after typing before searching and cancels outdated requests. `ProductModal` shows one product. `CartDrawer` shows items, quantity buttons and totals.

### Step 10: Make it responsive
The product grid adjusts its column count to the width. Under 600px the search box moves to its own row, the grid has two columns and product details stack.

## Limits
- There is one cart shared by all visitors, and it resets when the server restarts. For real use, add sessions and a database.
- No login or checkout.
- To deploy, serve `client/dist` behind a proxy that maps `/api` to Express, or build with `VITE_API_URL` set to the backend address.
