import React from 'react'
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext.jsx';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL
import { useState, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function WishListButton({ productId ,actionTaken}) {
    const location = useLocation();

    const { currentUser, updateUser } = useContext(AuthContext)
    const [inWishlist, setInWishlist] = useState(false)
    const isProductPage = location.pathname.startsWith('/product');


    useEffect(() => {
        setInWishlist(currentUser?.wishlist?.includes(productId))
    }, [currentUser, productId])


    const addToWishlist = () => {
        axios.put(`${API_URL}/product/wishlist/${productId}`, {}, { withCredentials: true })
            .then(response => {
                updateUser(response.data.user)
                if(!response.data.success){
                    actionTaken( productId)
                }
                toast.info(response.data.message);

            })
            .catch(error => {
                console.log(error);
                toast.error(error.response?.data?.message || error.response?.data?.error || "Something went wrong");
            });
    }

    const renderButton = () => {
        return (
            <button className={`btn-wishlist ${isProductPage ? 'btn-wish' : ''} ${inWishlist ? 'wishlisted' : ''}`} onClick={addToWishlist}>
                <i className={`bi ${inWishlist ? 'bi-heart-fill' : 'bi-heart'}`}></i>
            </button>)
    }

    return (
        <>
            {renderButton()}
        </>
    )
}

export default WishListButton