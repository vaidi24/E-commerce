const express = require('express');
const app = express();

app.use(express.json());

app.use('/users', require('./routes/userRoutes'));
app.use('/categories', require('./routes/categoryRoutes'));
app.use('/products', require('./routes/productRoutes'));
app.use('/cart', require('./routes/cartRoutes'));
app.use('/cart-items', require('./routes/cartItemRoutes'));
app.use('/orders', require('./routes/orderRoutes'));
app.use('/order-items', require('./routes/orderItemRoutes'));
app.use('/reviews', require('./routes/reviewRoutes'));
app.use('/customers', require('./routes/customerRoutes'));


app.listen(3000, () => console.log("Server running on port 3000"));
