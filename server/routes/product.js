var express = require('express');
var router = express.Router();
const productController = require('../controllers/productController');
const adminController = require('../controllers/adminController');
const Authenticate = require('../middleware/auth');
const upload = require('../utils/multer');


/* GET users listing. */
router.get('/', productController.getProducts);

router.post('/new-product',upload.array('imageUrl' ,12), adminController.newProduct);

router.get('/top-rated', productController.getTopRated)

router.get("/:id", productController.getProduct)

router.put('/cart/:id', Authenticate, productController.addToCart);

router.delete('/cart-remove/:id', Authenticate, productController.removeFromCart);

router.put('/wishlist/:id', Authenticate, productController.addToWishlist);

router.delete('/cart-clear', Authenticate, productController.clearCart);

router.delete('/wishlist-clear', Authenticate, productController.clearWishlist);

router.put('/reviews/:id', Authenticate, productController.addReview)

router.delete('/delete/:id', Authenticate, adminController.deleteProduct);


module.exports = router;
