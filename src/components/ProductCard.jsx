import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ id, name, price, image, category }) => {
    return (
        <Link to={`/product/${id}`} className="group block">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
                <img
                    src={image}
                    alt={name}
                    className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-white text-black px-4 py-2 text-sm font-medium shadow-lg hover:bg-black hover:text-white transition-colors">
                        Quick Add
                    </button>
                </div>
            </div>
            <div className="space-y-1">
                <p className="text-sm text-gray-500">{category}</p>
                <h3 className="text-lg font-medium text-gray-900 group-hover:text-gray-600 transition-colors">{name}</h3>
                <p className="text-gray-900 font-semibold">${price}</p>
            </div>
        </Link>
    );
};

export default ProductCard;
