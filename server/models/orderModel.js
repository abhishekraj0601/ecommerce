const mongoose = require('mongoose');
const orderSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    products: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        quantity: Number,
        color: String,
        price: Number,
        return: { type: Number, default: 0 },
    }],
    orderNotes: String,
    
    orderId: {
        type: String,
        unique: true,
        default: () => {
            return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
        }
    },

    totalAmount: Number,
    shippingAddress: {
        title: String,
        fullName: String,
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: String,
        contact: Number
    },
    orderTimeLine:{
        pending: { type: Date, default: Date.now() },
        confirmed: { type: Date, default: '' },
        shipped: { type: Date, default: '' },
        delivered: { type: Date, default: '' },
        cancelled: { type: Date, default: '' },
        refunded: { type: Date, default: '' },
        returned: { type: Date, default: '' },
    },
    orderNotes: String,
    paymentMethod: String,
    shippingMethod: String,
    status: { type: String, default: 'pending' , enum: ['pending', 'confirmed', 'delivered', 'cancelled' , 'refunded' , 'shipped' , 'returned']},
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() }
})
module.exports = mongoose.model('Order', orderSchema)