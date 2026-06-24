const express           = require('express');
const router            = express.Router();
const productController = require('../controllers/productController');
const { validateProduct } = require('../middleware/validateProduct');
const { protect }       = require('../middleware/auth');
const upload            = require('../middleware/upload');

// Public routes (Task 1)
router.get('/',        productController.getAllProducts);   // GET all (paginated)
router.get('/search',  productController.searchProducts);  // GET search  (Task 4)
router.get('/:id',     productController.getProductById);  // GET single

// Protected routes - require valid JWT  (Tasks 1 + 3)
router.post(
  '/',
  protect,
  upload.single('image'),    // Task 4: file upload
  validateProduct,
  productController.createProduct
);

router.put(
  '/:id',
  protect,
  upload.single('image'),
  productController.updateProduct
);

router.delete('/:id', protect, productController.deleteProduct);

module.exports = router;
