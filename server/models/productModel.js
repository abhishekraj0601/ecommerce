const mongoose = require('mongoose');
const productSchema = mongoose.Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    sku: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    brand: { type: String, required: true },
    price: {
        price: { type: Number, default: 0 },
        compareAtPrice: { type: Number, default: 0 },
        discount: {type: Number , default:0}
    },
    inventry: {
        available: { type: Boolean, default: false },
        quantity: { type: Number, default: 0 },
        lowStockAlert: { type: Number, default: 0 },
        trackInventry: { type: Boolean, default: false },
        backorder: { type: Boolean, default: false },
    },
    meta: {
        title: { type: String, default: '' },
        description: { type: String, default: '' },
    },
    color: [String],
    dimentions: {
        width: { type: Number, default: 0 },
        height: { type: Number, default: 0 },
        depth: { type: Number, default: 0 },
        weight: { type: Number, default: 0 }
    },
    return: { type: Number, default: 0 },
    warranty: { type: Number, default: 0 },
    material: { type: String, default: '' },
    highlights: [String],
    status: { type: String, default: 'active' },
    images: [{ type: String }],
    shortdescription: { type: String },
    description: { type: String },
    reviews: [{
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        comment: String,
        rating: { type: Number, default: 0 },
        createdAt: { type: Date, default: Date.now() }
    }],
    totalSold: { type: Number, default: 0 },
    tags: [String],
    admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() }

})

module.exports = mongoose.model('Product', productSchema)