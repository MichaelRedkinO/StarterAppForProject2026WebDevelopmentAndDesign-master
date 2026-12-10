// load express
const express = require('express');
// load handlebars
const exphbs = require('express-handlebars');

// instantiate express
const app = express();

const PORT = 3000;

// configure express to use handlebars as templating engine
app.engine(
  'hbs',
  exphbs.engine({
    extname: '.hbs',
    // use this layout by default - if you have different layout
    // for say home page - you can toggle this in your code
    defaultLayout: 'default',
    // set location of layouts
    layoutsDir: 'views/layouts',
    // set location of partials - header, footer, etc
    partialsDir: 'views/partials',
    // helpers are small functions you can call from a template
    // e.g. {{euro price}} turns 12.5 into €12.50
    helpers: {
      euro: (amount) => '€' + Number(amount).toFixed(2),
    },
  })
);

// load the product catalogue from a JSON file
// each product has: id, name, description, price, image, alt
const products = require('./data/products.json');
// set the view engine to handlesbards
app.set('view engine', 'hbs');
// where to find all of the view
app.set('views',  'views');


// where to find static files - css, images, js

app.use(express.static('public'));
// read form data sent with method="post"  I WILL BE USING THIS FOR LOGIN FOR NOW
app.use(express.urlencoded({ extended: false }));

// home page or home route
app.get('/', (req, res) => {
  // set active for navigation
  const state = { home: true };
  const head = { title: 'Home', description: 'Lalaplalaland is a calm hotel by the sea, mountains and waterfalls. Browse our rooms and book your stay online.' };
  // pass products too, for the room dropdown in the booking form
  res.render('index', { state, head, products });
});




// about route
app.get('/about', (req, res) => {
  const state = { about: true };
  const head = { title: 'About Us', description: 'Learn about Lalaplalaland, a small hotel where every room has a view of the sea, the mountains or a garden.' };
  res.render('about', { state, head });
});




// contact route
app.get('/contact', (req, res) => {
  const state = { contact: true };
  const head = { title: 'Contact', description: 'Contact Lalaplalaland hotel by phone, email or our contact form. Reception is open 24 hours a day.' };
  res.render('contact', { state, head });
});


// contact form sent - prototype: nothing is stored or emailed
app.post('/contact', (req, res) => {
  const state = { contact: true };
  const head = { title: 'Message sent', description: 'Thank you for contacting Lalaplalaland hotel.' };
  res.render('contact', { state, head, sent: true });
});


// login page
app.get('/login', (req, res) => {
  const state = { login: true };
  const head = { title: 'Log in', description: 'Log in to your Lalaplalaland account to manage your hotel bookings.' };
  res.render('login', { state, head });
});

// login form sent - prototype: one demo account, no real sessions
app.post('/login', (req, res) => {
  const state = { login: true };
  const head = { title: 'Log in', description: 'Log in to your Lalaplalaland account to manage your hotel bookings.' };
  const ok = req.body.email === 'guest@lalaplalaland.example'
          && req.body.password === 'Guest123';
  res.render('login', { state, head, ok, failed: !ok, email: req.body.email });
});

// register page
app.get('/register', (req, res) => {
  const state = { login: true };
  const head = { title: 'Create an account', description: 'Create a free Lalaplalaland account to book hotel rooms faster.' };
  res.render('register', { state, head });
});

// register form sent - prototype: nothing is stored
app.post('/register', (req, res) => {
  const state = { login: true };
  const head = { title: 'Account created', description: 'Your Lalaplalaland account has been created.' };
  res.render('register', { state, head, sent: true });
});





// shop route - lists every product
app.get('/shop', (req, res) => {
  const state = { shop: true };
  const head = { title: 'Rooms', description: 'Compare our six hotel rooms with sea, mountain, city and garden views. Prices per night from 89 euro.' };
  // pass the whole products array to the "shop" view
  // the view loops over it with {{#each products}}
  res.render('shop', { state, head, products });
});

// product detail route - :id is a route parameter
// e.g. /product/3 gives req.params.id === '3'
app.get('/product/:id', (req, res) => {
  // find the one product whose id matches the URL
  const product = products.find((p) => p.id === req.params.id);

  // no match - send a 404 page instead
  if (!product) {
    const head = { title: 'Product not found', description: 'This page could not be found at Lalaplalaland hotel.' };
    return res.status(404).render('404', { head });
  }

   const state = { shop: true };
  const head = { title: product.name, description: product.description };
  res.render('product', { state, head, product });
});

// cart route - the page itself is mostly empty;
// public/js/cart.js fills it in from localStorage in the browser
app.get('/cart', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Your cart', description: 'Review the rooms and number of nights in your Lalaplalaland cart.' };
  res.render('cart', { state, head });
});

// checkout route - a starting point for your checkout form
app.get('/checkout', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Checkout', description: 'Confirm your Lalaplalaland hotel booking. You pay at the hotel, no card details are needed online.' };
  res.render('checkout', { state, head });
});



// checkout form sent - prototype: shows a confirmation, nothing is stored
app.post('/checkout', (req, res) => {
  const state = { cart: true };
  const head = { title: 'Booking confirmed', description: 'Your Lalaplalaland booking request has been received.' };
  res.render('confirmation', { state, head, name: req.body.firstName });
});











app.get('/api/products', (req, res) => {
  res.json(products);
});



// Start the server
// this code will give an error if the port is already in use,
//  for example if you have another terminal running the app

app.listen(PORT, (error) => {
  // error is only set if the server could not start
  if (error) {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Is the app already running in another terminal?`);
    } else {
      console.error('Server failed to start:', error.message);
    }
    process.exit(1); // stop the program with a "failed" exit code
  }

  console.log(`Server is running on http://localhost:${PORT}`);
});