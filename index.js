import express from 'express';
import Product from './models/product.modul.js';
import mongoose from 'mongoose';
import productsRouter from './routes/product.rout.js';
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/api/products', productsRouter);

mongoose.connect('mongodb://localhost:27017/api')
  .then(() => {
        console.log('Connected'); 
        app.listen(3000  , () => {
        console.log('Server is running on port 3000');
        });
    })
  .catch(err => console.error(err));