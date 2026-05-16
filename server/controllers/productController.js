const productModel = require('../models/productModel');
const userModel = require('../models/userModel');
const reviewModel = require('../models/reviewModel');



exports.getProduct = async (req, res) => {
  try {
    const products = await productModel.findById(req.params.id).populate('reviews.user');
    res.status(200).json(products);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
 exports.getProducts = async (req, res) => {
    try {
      const products = await productModel.find();
      res.status(200).json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.addToCart = async (req, res) => {
  try {
    const productId = req.params.id;
    const { color, quantity = 1 } = req.body;

    if (quantity <= 0) {
      return res.status(400).json({ error: 'Quantity must be at least 1' });
    }

    const user = await userModel.findById(req.user.userID)
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    if (!product.inventry.available || product.inventry.quantity < quantity) {
      return res.status(400).json({ error: 'out of stock' });
    }
    const existingItemIndex = user.cart.findIndex(item =>
      item.product.toString() === productId );

    if (existingItemIndex !== -1) {
      if(user.cart[existingItemIndex].quantity + Number(quantity) > product.inventry.quantity){
        return res.status(400).json({ error: 'out of stock' });
      }
      user.cart[existingItemIndex].color = color;
      user.cart[existingItemIndex].quantity += Number(quantity);
    } else {
      user.cart.push({
        product: productId,
        color,
        quantity: Number(quantity)
      });
    }
    await user.save();
    res.status(200).json({ success: true, message: 'Cart Updated', user });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const cartItemId = req.params.id;
    const user = await userModel.findOneAndUpdate(
      { _id: req.user.userID },
      { $pull: { cart: { _id: cartItemId } } },
      { new: true }
    )
    if (user) await user.populate('cart.product');
    res.status(200).json({ success: true, message: 'Removed', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.addToWishlist = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.userID);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    const product = await productModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (user.wishlist.includes(product._id)) {
      user.wishlist.pull(product._id);
      await user.save();
      return res.status(200).json({ success: false, message: 'WishList Removed', user });
    } else {
      user.wishlist.push(product._id);
      await user.save();
      return res.status(200).json({ success: true, message: 'WishList Added', user });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};


exports.clearCart = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.userID);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    user.cart = [];
    await user.save();
    res.status(200).json({ message: 'Cart cleared successfully', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.clearWishlist = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.userID);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    user.wishlist = [];
    await user.save();
    res.status(200).json({ message: 'Wishlist cleared successfully', user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getTopRated = async (req, res) => {
  try {
    const products = await productModel.aggregate([
      {
        $addFields: {
          avgRating: { $ifNull: [{ $avg: "$reviews.rating" }, 0] }
        }
      },
      { $sort: { avgRating: -1, createdAt: -1 } },
      { $limit: 8 }
    ]);
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.addReview = async (req, res) => {
  try {
    const productId = req.params.id;
    const { rating, comment } = req.body;

    const product = await productModel.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    const review = {
      user: req.user.userID,
      rating: Number(rating),
      comment,
      createdAt: new Date()
    }
    product.reviews.push(review);
    await product.save();
    res.status(200).json({ message: 'Review added successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
