import express from 'express';
import { createProduct, deleteProduct, getProducts } from '../conrtollers/productController.js';
const router = express.Router();

router.get('/', getAProducts);
router.get('/:id', getProduct);
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;