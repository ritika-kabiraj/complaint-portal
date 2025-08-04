require('dotenv').config();
const express = require('express');
const session = require('express-session');
const web = require('./routes/web');
const connectdb = require('./db/db');  

const app = express();
const PORT = 3000;

// session middleware
app.use(session({
  secret: 'your-secret-key', 
  resave: false,
  saveUninitialized: false,
}));

app.use('/images', express.static('images'));


// middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// serving static files
app.use(express.static('public'));

// setting EJS as the view engine
app.set('view engine', 'ejs');

// routes
app.use('/', web);

// starting server
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
