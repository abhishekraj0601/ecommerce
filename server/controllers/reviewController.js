const reviewModel = require('../models/reviewModel');

exports.getReviews = async (req, res) => {
    try {
        const reviews = await reviewModel.find();
        res.status(200).json(reviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};