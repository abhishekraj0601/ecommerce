import React from 'react'
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext.jsx';
import { toast } from 'react-toastify';
import { useState, useContext, useEffect } from 'react';
const API_URL = import.meta.env.VITE_API_URL
import { useLocation } from 'react-router-dom';
import CartOffcampus from './CartOffcampus.jsx';

function CartButton({ productId, data, actionTaken }) {
    const location = useLocation();
    const { currentUser, updateUser } = useContext(AuthContext)
    const [inCart, setInCart] = useState(false)
    const [isLoading, setIsLoading] = useState(false);
    const isProductPage = location.pathname.startsWith('/product');
    const isCartPage = location.pathname.startsWith('/cart');
    const itemQuantity = currentUser?.cart?.find(item => (item.product?._id || item.product) === productId)?.quantity || 0
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    useEffect(() => {
        const isInCart = currentUser?.cart?.some(item => (item.product?._id || item.product) === productId);
        setInCart(isInCart);
    }, [currentUser, productId])

    const addToCart = () => {
        setIsLoading(true);
        axios.put(
            `${API_URL}/product/cart/${productId}`, data, { withCredentials: true })
            .then(response => {
                updateUser(response.data.user)
                toast.info(response.data.message);
                handleShow();
            })
            .catch(error => {
                console.log(error);
                toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
            })
            .finally(() => setIsLoading(false));
    }

    const renderButton = () => {
        return (
            <button onClick={addToCart} disabled={isLoading} className={`btn ${inCart ? "btn-success" : "btn-buy"} ${isProductPage && "btn-lg "} shadow-sm`} >{!isCartPage && <i className={`bi ${inCart ? "bi-check-circle-fill" : "bi-cart-plus"} me-2`}></i>}{inCart ? isCartPage ? "Remove" : itemQuantity > 1 ? "In Cart (" + itemQuantity + ")" : "Added" : isProductPage ? "Add to Cart" : "Add"}</button>
        )
    }
    return (
        <div>
            {renderButton()}
            <CartOffcampus show={show} handleClose={handleClose} />
        </div>
    )
}

export default CartButton