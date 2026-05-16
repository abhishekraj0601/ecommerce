const productModel = require('../models/productModel');
const orderModel = require('../models/orderModel');
const userModel = require('../models/userModel');
const upload = require('../utils/multer');


exports.newProduct = async (req, res) => {
  try {
    const {name ,slug ,sku , shortDescription , price ,category , description , material , warranty , meta , inventry , brand , tags ,highlight , color , dimentions , imageUrl ,status} = req.body;
    const parseNestedField = (value) => {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    };

    
    const newProduct = await productModel.create({
      name,
      slug,
      sku,
      shortDescription,
      price: parseNestedField(req.body.price),
      category,
      description,
      material,
      warranty,
      meta,
      inventry: parseNestedField(req.body.inventry),
      brand,
      tags: parseNestedField(req.body.tags),
      highlights: parseNestedField(req.body.highlights),
      status,
      return:req.body.return,
      color: parseNestedField(req.body.color),
      dimentions: parseNestedField(req.body.dimentions),
      admin: req.user.userID,

    });
    

    if (req.files && req.files.length > 0) {
      const files = req.files.map(file => file.filename);
      newProduct.images = files;
    }
    await newProduct.save();
    res.status(201).json({ message: 'Product created successfully ', product: newProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }

}

exports.getOrders = async (req, res) => {
  try {
    const order = await orderModel.find().populate('products.product').populate('user').sort({ createdAt: -1 });
    res.status(200).json({ orders: order });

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

exports.getAdmin = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.userID);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    if(user.role !== 'admin') return res.status(401).json({ error: 'Unauthorized' });
    const products = await productModel.find();
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    await productModel.findByIdAndDelete(productId);
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};