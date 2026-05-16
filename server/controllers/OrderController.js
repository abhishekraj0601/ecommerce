const userModel = require('../models/userModel');
const productModel = require('../models/productModel');
const orderModel = require('../models/orderModel');
const authenticate = require('../middleware/auth');


exports.checkout = async (req, res) => {
    try {
        const {data,items ,total} = req.body
        const { shippingAddress, shippingMethod, paymentMethod ,saveAddress } = data;
        const user = await userModel.findById(req.user.userID);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const item = items.map(item => ({
            product: item.product._id,
            quantity: item.quantity || 1,
            color: item.color,
            price: item.product.price.price
        }));
        const products = await productModel.find({ _id: { $in: item.map(i => i.product) } });
        if (!products) {
            return res.status(404).json({ error: 'Product not found' });
        }
        
        for (const orderItem of item) {
            const product = products.find(p => p._id.toString() === orderItem.product.toString());
            if (!product || Number(product.inventry.quantity) < orderItem.quantity) {
                return res.status(400).json({ error: `Product ${product?.name || 'Unknown'} is out of stock or not found` });
            }
        }
        
        const order = await orderModel.create({
            user: user._id,
            shippingAddress,
            shippingMethod,
            paymentMethod,
            products: item,
            totalAmount: total,
        });

        // Check if address already exists by comparing specific fields
        const addressExists = user.address.some(addr => 
            addr.street === shippingAddress.street && 
            addr.zipCode === shippingAddress.zipCode
        );

        if (saveAddress && !addressExists) {
            user.address.push(shippingAddress);
        }

        const bulkOps = item.map(orderItem => ({
            updateOne: {
                filter: { _id: orderItem.product },
                update: { $inc: { 'inventry.quantity': -orderItem.quantity , 'totalSold': orderItem.quantity  } }
            }
        }));
        await productModel.bulkWrite(bulkOps);

        user.cart = [];
        user.orders.push(order._id);
        await user.save();
        res.status(200).json({ message: 'Order placed successfully' ,user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.cancelOrder = async (req, res) => {
    try {
        const { id } = req.params;
        const order = await orderModel.findById(id);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        order.status = 'cancelled';
        order.orderTimeLine.cancelled = Date.now();
        await order.save();
        res.status(200).json({ message: 'Order cancelled successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const order = await orderModel.findById(id);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        order.status = status;
        order.orderTimeLine[status] = Date.now();
        await order.save();
        res.status(200).json({ message: 'Order status updated successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};