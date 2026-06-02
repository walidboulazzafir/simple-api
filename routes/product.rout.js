import expess from 'express';
const router = expess.Router();
import { getProducts, getSingleProduct, addProduct, updateProduct, deleteProduct } from '../controllers/productController.js';

//get all products
router.get('/',getProducts);
//get single product
router.get('/:id',getSingleProduct);
//add product
router.post('/',addProduct); 

//update product
router.put('/:id',updateProduct);

//delete product
router.delete('/:id',deleteProduct);

export default router;