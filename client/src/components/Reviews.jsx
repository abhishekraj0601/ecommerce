import React from 'react'
import ReviewCard from '../components/ReviewCard'
const API_URL = import.meta.env.VITE_API_URL
import axios from 'axios';
import { useState, useEffect } from 'react';

function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const fetchReviews = async () => {
        try {
            const response = await axios.get(`${API_URL}/users/reviews`);
            setReviews(response.data);
        } catch (error) {
            console.error(error);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };
    useEffect(() => {
        fetchReviews();
    }, []);

    return (
        <section id="reviews" class="container py-5 my-4 bg-white">
            <div class="text-center mb-5">
                <h2 class="fw-bold mb-2">What Our Customers Say</h2>
                <p class="text-muted">Real reviews from real travelers and professionals</p>
            </div>

            <div class="row g-4">
                {isLoading && <div className='text-center'>
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p>Loading...</p>
                </div>}
                {error && <div className='text-center'>
                    <div class="alert alert-danger" role="alert">
                        {error}
                    </div>
                </div>}

                {!isLoading && !error && reviews.length === 0 && <div className='text-center'>
                    <div class="alert alert-info" role="alert">
                        No reviews found.
                    </div>
                </div>}
                {reviews.map((review) => (
                    <ReviewCard key={review._id} review={review} />
                ))}



            </div>

            {!isLoading && !error && reviews.length > 0 && 
            <div class="text-center mt-5 pt-4 border-top">
                <div class="d-flex flex-wrap justify-content-center gap-4 text-muted small">
                    <span><i class="bi bi-check-circle-fill text-success me-1"></i> 4.9/5 Average Rating</span>
                    <span><i class="bi bi-check-circle-fill text-success me-1"></i> 2,500+ Verified Reviews</span>
                    <span><i class="bi bi-check-circle-fill text-success me-1"></i> 98% Would Recommend</span>
                </div>
            </div>}
        </section>
    )
}

export default Reviews