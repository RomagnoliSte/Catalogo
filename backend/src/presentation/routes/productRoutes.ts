import { Router } from 'express';
import { ProductController } from '../controllers/ProductController.js';

const router = Router();
const controller = new ProductController();

router.get('/products', controller.getProducts);
router.get('/products/categories', controller.getCategories);
router.get('/products/brands', controller.getBrands);
router.get('/products/vehicles', controller.getVehicles);
router.get('/products/:id', controller.getProductById);

export default router;

