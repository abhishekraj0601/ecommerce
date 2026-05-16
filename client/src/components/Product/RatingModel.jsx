import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL;

function RatingModel({ show, handleClose, product }) {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!comment.trim()) return toast.error("Please provide a review comment");

        setLoading(true);
        try {
            const response = await axios.put(`${API_URL}/product/reviews/${product._id}`, {
                rating,
                comment
            }, { withCredentials: true });

            toast.success(response.data.message || "Thank you for your review!");
            setComment('');
            setRating(5);
            handleClose();
        } catch (error) {
            console.error(error);
            toast.error(error.response?.data?.message || "Failed to submit review");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton className="border-bottom">
                <Modal.Title className="fw-bold">Rate & Review Product</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body className="p-4">
                    <div className="text-center mb-4">
                        <img
                            src={`${API_URL}/images/${product?.images?.[0]}`}
                            alt={product?.name}
                            className="rounded-3 shadow-sm mb-3"
                            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                        />
                        <h6 className="fw-bold text-primary mb-1">{product?.name}</h6>
                        <p className="text-muted small">Share your thoughts with other shoppers</p>
                    </div>

                    <div className="mb-4 text-center">
                        <label className="form-label d-block fw-bold mb-3">Your Rating</label>
                        <div className="star-rating d-inline-flex">
                            {[5, 4, 3, 2, 1].map((num) => (
                                <React.Fragment key={num}>
                                    <input type="radio" id={`rate-${num}`} name="rating" value={num} checked={rating === num} onChange={() => setRating(num)} />
                                    <label htmlFor={`rate-${num}`} title={`${num} stars`}><i className="bi bi-star-fill"></i></label>
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="reviewComment" className="form-label fw-bold">Your Review</label>
                        <textarea id="reviewComment" className="form-lc" rows="4" placeholder="What did you think about the quality, design, and fit?" value={comment} onChange={(e) => setComment(e.target.value)} required></textarea>
                    </div>
                </Modal.Body>
                <Modal.Footer className="border-top">
                    <Button variant="light" onClick={handleClose} disabled={loading}>Cancel</Button>
                    <button type="submit" className="btn-save" disabled={loading}>{loading ? 'Submitting...' : 'Submit Review'}</button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
}

export default RatingModel;