# SmartCart — Online Shopping Website

SmartCart is a responsive, front-end e-commerce mini project built with HTML, CSS, and vanilla JavaScript. It uses browser `localStorage` for the shopping cart, demo account, and latest order, so it runs without a server-side database or paid API.

## Features

- Responsive storefront, mobile navigation, category browsing, and product cards
- Product search, category filtering, and price/rating sorting
- Shopping cart with quantity controls, item removal, and automatic totals
- Buy Now and checkout with required-field validation and a sample order confirmation
- Local demo account registration and sign-in
- Contact and newsletter forms with interactive confirmation messages
- Accessible labels, keyboard-dismissable dialogs, and reduced-motion support

## Project structure

```text
SmartCart/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── README.md
```

Product and category photography is loaded from Unsplash image URLs. An internet connection is needed to display those images and the optional Google Fonts; the shopping functionality itself runs locally.

## Run locally

1. Download or clone this project.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` with the **Live Server** extension, or open the HTML file directly in a modern browser.

No build step, package installation, API key, or database is required.

## Demo account behavior

Registration stores a demo name, email, and password in this browser’s `localStorage` only. Sign-in checks that saved demo account; it is not production authentication and should not be used for real credentials. The cart and latest placed order are also kept in local storage. Clear the browser site data to reset the demo.

## Customization

Edit the product and category arrays near the top of `script.js` to update the store inventory and image URLs. Product prices are displayed in USD and can be changed in the `formatPrice` helper if needed.
