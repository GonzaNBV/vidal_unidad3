const express = require('express');
require('dotenv').config();
const connectDB = require('./config/database');
const productRoutes = require('./routes/productRoutes');

connectDB();

const app = express();

app.use(express.static('public'));
app.use(express.json());

app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));