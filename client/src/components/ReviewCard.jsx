import React from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { useEffect, useContext, useState } from 'react';
const API_URL = import.meta.env.VITE_API_URL

function ReviewCard({review}) {
  const time = new Date(review.createdAt).toLocaleString();

  return (
    <div class="col-md-4">
          <div class="review-card">
            <div class="d-flex align-items-center mb-3">
              <img src={`${API_URL}/images/${review.user.profilePic}`} class="review-avatar me-3" alt="Sarah M."/>
              <div>
                <div class="review-author">{review.user.userName}</div>
                <div class="review-date">Verified Buyer • {time}</div>
              </div>
            </div>
            <div class="review-rating mb-2">
              <i class={`bi ${review.rating >= 1 ? 'bi-star-fill' : ' bi-star'}`}></i>
              <i class={`bi ${review.rating >= 2 ? 'bi-star-fill' : ' bi-star'}`}></i>
              <i class={`bi ${review.rating >= 3 ? 'bi-star-fill' : ' bi-star'}`}></i>
              <i class={`bi ${review.rating >= 4 ? 'bi-star-fill' : ' bi-star'}`}></i>
              <i class={`bi ${review.rating >= 5 ? 'bi-star-fill' : ' bi-star'}`}></i>
             
            </div>
            <p class="review-text">" {review.comment} "</p>
          </div>
        </div>
  )
}

export default ReviewCard