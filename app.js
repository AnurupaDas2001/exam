const express = require('express');
require('dotenv').config();
const dbCon = require('./app/config/dbcon');
const path = require('path');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');

const app = express();


dbCon();

// Session
app.use(session({
  cookie: { maxAge: 60000 },
  secret: 'anuuuuuuuuuu',
  resave: false,
  saveUninitialized: false
}));


app.use(cookieParser());
app.use(flash());

// Flash to views
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set view engine and views folder
app.set('view engine', 'ejs');
app.set('views', 'views');

// Static folder
app.use(express.static('public'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const adminDashboardRoute = require('./app/routes/adminRouter');  
app.use('/admin', adminDashboardRoute);
const categoryRoute = require('./app/routes/categoryRouter');     
 app.use('/admin/categories', categoryRoute);
const productRoute = require('./app/routes/productRouter');  
app.use('/admin/products', productRoute);
const customerRoute = require('./app/routes/customerRouter');             // /
app.use('/', customerRoute);


const port =3013
app.listen(port,()=>{
    console.log(`Server running successfully at ${port}`)
})