const express = require('express');
const session = require('express-session');

const generalRoutes = require('./router/general').general;
const customerRoutes = require('./router/auth_users').authenticated;

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(
  session({
    secret: 'bookstore_session_secret',
    resave: true,
    saveUninitialized: true,
  })
);

app.use('/', generalRoutes);
app.use('/customer', customerRoutes);

app.listen(PORT, () => {
  console.log(`Online bookstore server running at http://localhost:${PORT}`);
});
