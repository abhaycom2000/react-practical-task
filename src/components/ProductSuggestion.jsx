import React, { useContext, useState } from 'react';
import { UserContext } from '../Context/UserContext';
import { useNavigate } from 'react-router-dom';
import { FaCartPlus, FaTrashAlt } from 'react-icons/fa';
import StarRating from './StarRating';

const ProductSuggestion = () => {
    const { products } = useContext(UserContext);
    const navigate = useNavigate();

    return (
        <div className="container mx-auto p-4 bg-gray-100 min-h-screen ">
            <h2 className="text-2xl font-bold mb-6 text-center">Suggested Products</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.slice(0, 3).map(prod => (
                    <div key={prod.id} className="bg-white p-4 rounded-lg shadow-lg flex flex-col">
                        <img src={prod.image} alt={prod.title} className="h-48 object-contain mb-4" />
                        <h3 className="font-semibold flex-1">{prod.title}</h3>
                        <p className="font-bold mt-2">₹{prod.price}</p>
                        <StarRating rating={prod.rating.rate} />
                    </div>
                ))}
            </div>

            <button
                onClick={() => navigate('/products')}
                className="mt-6 block mx-auto bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700"
            >
                View All
            </button>

        </div>
    );
};

export default ProductSuggestion;
