import express from 'express';
import { createProduct, deleteProduct, getAllProducts } from '../conrtollers/productController.js';
const router = express.Router();

router.get('/', getAllProducts);
router.post('/', createProduct);
router.delete('/', deleteProduct);

export default router;