var express = require('express');
var router = express.Router();
const UserController = require('../controllers/UserController');
const OrderController = require('../controllers/OrderController');
const Authenticate = require('../middleware/auth');


/* GET home page. */
router.get('/', function(req, res, next) {
res.send('respond with a resource');
});

router.get('/current-user',Authenticate, UserController.getCurrentUser);

router.post('/login', UserController.login);

router.post('/register', UserController.register);

router.get('/logout', UserController.logout);

router.get('/cart', Authenticate, UserController.getCart);

router.get('/wishlist', Authenticate, UserController.getWishlist);

router.get('/orders', Authenticate, UserController.getOrders);

router.post('/checkout', Authenticate, OrderController.checkout)

router.put('/orders/:id/cancel', Authenticate, OrderController.cancelOrder);

router.put('/orders/:id/status', Authenticate, OrderController.updateOrderStatus);

router.post('/forgot-password', UserController.forgotPassword);

router.post('/reset-password', UserController.resetPassword);






module.exports = router;
