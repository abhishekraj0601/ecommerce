const mongoose = require('mongoose');
const userSchema = mongoose.Schema({
    profilePic: {
        type: String,
        default: ''
    },
    userName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false

    },
    phone: {
        type: Number,
    },
    address: [{
        title: String,
        fullName: String,
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: String,
        contact: Number,
        isDefault: { type: Boolean, default: false }
    }],

    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    cart: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        color: String,
        quantity: { type: Number, default: 1 }
    }],
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    newsLetter: {
        type: Boolean,
        default: false
    },
    verified: {
        type: Boolean,
        default: false
    },

    passwordValidate: {
        lockUntil: Date,
        failedCount: {
            type: Number,
            default: 0,
            max: 5
        }
    },
    verificationToken: {
        type: String,
        default: '',
        select: false
    },
    verificationExpire: {
        type: Date,
        default: Date,
        select: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },

})
module.exports = mongoose.model('User', userSchema);
