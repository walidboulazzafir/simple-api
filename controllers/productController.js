import Product from '../models/product.modul.js';
export const getProducts = async (req , res) => {
    try{
        const products = await Product.find();
        res.json(products);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
}

export const getSingleProduct = async (req , res) => {
    try{
        const product = await Product.findById(req.params.id);
        if(!product){
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json(product);
    }catch(err){
        res.status(500).json({ message: err.message });
    }
};

export const addProduct = async (req , res) => {
    try{
       const product = await Product.create(req.body);
       res.status(201).json({ message: 'Product created successfully', product });
    }catch(err){   
        res.status(500).json({ message: err.message });
    }
};

export const updateProduct = async (req , res) => {
    try{
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!product){
            return res.status(404).json({ message: 'Product not found' });
        }   
        res.json({ message: 'Product updated successfully', product });
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
};

export const deleteProduct =  async (req , res) => {
    try{
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product){
            return res.status(404).json({ message: 'Product not found' });
        }
    }
    catch(err){
        res.status(500).json({ message: err.message });
    }
        res.json({ message: 'Product deleted successfully' });
    };



   
