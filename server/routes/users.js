var express = require('express');
var router = express.Router();
const adminController = require('../controllers/adminController');
const reviewcontroller = require('../controllers/reviewController');
const Authenticate = require('../middleware/auth');
const userController = require('../controllers/UserController');



/* GET users listing. */
router.get('/admin', Authenticate, adminController.getAdmin);

router.get('/admin-orders', Authenticate, adminController.getOrders);

router.get('/all-product', Authenticate, adminController.getProducts);

router.get('/reviews' , reviewcontroller.getReviews)

router.put('/update-address', Authenticate, userController.updateAddress);

router.delete('/delete-address/:id', Authenticate, userController.deleteAddress);

router.put('/edit-address/:id', Authenticate, userController.editAddress);

router.put('/update-password', Authenticate, userController.updatePassword);

router.put('/update-profile', Authenticate, userController.updateProfile);



module.exports = router;
