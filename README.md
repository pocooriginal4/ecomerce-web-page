# ecomerce-web-page

A functional e-commerce web app inspired by Amazon, built with vanilla JavaScript, HTML, and CSS.

## Features

- Product listing with search
- Shopping cart (add, remove, update quantities)
- Checkout page with shipping options
- Order placement and order history
- Backend with Node.js to save and retrieve orders

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript (ES Modules)
- **Backend:** Node.js + Express
- **Testing:** Jasmine
- **Other:** Day.js for dates, localStorage for cart persistence

## Project Structure

```
ecomerce-web-page/
├── frontend/
│   ├── amazon.html        # Main product page
│   ├── checkout.html      # Checkout page
│   ├── orders.html        # Order history page
│   ├── scripts/           # JavaScript logic
│   ├── styles/            # CSS files
│   ├── data/              # Product data and backend calls
│   └── tests-jasmine/     # Unit tests
└── backend/
    ├── server.js          # Express server
    └── ordenes.json       # Stored orders
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/ecomerce-web-page.git
cd ecomerce-web-page
```

### 2. Start the backend

```bash
cd backend
npm install
node server.js
```

The server runs on `http://localhost:3000`.

### 3. Open the frontend

Open `frontend/amazon.html` in your browser. No build step needed.

## Running Tests

Open `frontend/tests-jasmine/tests.html` in your browser to run the Jasmine test suite.
