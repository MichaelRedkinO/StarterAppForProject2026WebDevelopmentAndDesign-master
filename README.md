# Lalaplalaland – hotel booking prototype

A responsive, mobile-first website for a fictional hotel, built for the Web Development and Design project 2026 (ATU Sligo).
Visitors can browse rooms, add them to a cart (number of nights), and send a booking request.

Built with Node.js, Express, Handlebars and Bootstrap 5.

## How to run

1. Install Node.js (LTS version).
2. In the project folder, install the libraries:
   ```
   npm install
   ```
3. Start the server:
   ```
   node app.js
   ```
4. Open http://localhost:3000 in your browser.

## Demo login

There is one demo account for testing the login form:

- Email: `guest@lalaplalaland.example`
- Password: `Guest123`

## Pages

| Page | URL |
|---|---|
| Home (banner and booking form) | `/` |
| Rooms (6 rooms) | `/shop` |
| One room | `/product/1` to `/product/6` |
| About Us | `/about` |
| Contact | `/contact` |
| Log in / Register | `/login`, `/register` |
| Cart | `/cart` |
| Checkout | `/checkout` |

## Notes

- This is a prototype: no bookings, messages or accounts are stored, and no payment card details are asked for (guests pay at the hotel).
- The cart is saved in the browser's localStorage by `public/js/cart.js`, so it survives a page reload.
- The site loads the minified files `public/css/styles.min.css` and `public/js/cart.min.js`. After editing `styles.css` or `cart.js`, create the minified copies again.
- Rooms are stored in `data/products.json`; images are in `public/images/`.
- Photos are from Unsplash (Unsplash Licence): Vincent Yap, Clay Banks, Colton Jones, Tran Vinh, Roberto Nickson, Thomas Despeyroux and Jörg Angeli.

Mykhailo Redkin – S00286090
