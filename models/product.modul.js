import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required']
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        default: 0 
    },
    img: {
        type: String,
        required: false 
    },
    },
        {
        timestamps: true
        }  
   
);

const Product = mongoose.model('Product', productSchema);

export default Product;