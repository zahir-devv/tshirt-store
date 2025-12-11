import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { ArrowLeft, Star, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();

    const [selectedSize, setSelectedSize] = useState('M');
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold mb-4">Product not found</h2>
                <Link to="/shop" className="text-black underline">Back to Shop</Link>
            </div>
        );
    }

    const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

    return (
        <div className="bg-white min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/shop" className="inline-flex items-center text-gray-500 hover:text-black mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Shop
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                    {/* Image Section */}
                    <div className="space-y-4">
                        <div className="aspect-[3/4] bg-gray-100 overflow-hidden rounded-sm">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </div>

                    {/* Details Section */}
                    <div>
                        <div className="mb-8">
                            <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">{product.name}</h1>
                            <div className="flex items-center gap-4 mb-6">
                                <p className="text-2xl font-semibold text-gray-900">${product.price}</p>
                                <div className="flex items-center text-yellow-500">
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-current" />
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="text-gray-400 text-sm ml-2">(42 reviews)</span>
                                </div>
                            </div>
                            <p className="text-gray-600 leading-relaxed">{product.description}</p>
                        </div>

                        <div className="border-t border-gray-100 py-8 space-y-8">
                            {/* Size Selector */}
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <label className="font-medium text-gray-900">Select Size</label>
                                    <button className="text-sm text-gray-500 underline">Size Guide</button>
                                </div>
                                <div className="grid grid-cols-6 gap-2">
                                    {sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`py-3 text-sm font-medium border transition-all ${selectedSize === size
                                                    ? 'border-black bg-black text-white'
                                                    : 'border-gray-200 text-gray-900 hover:border-black'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity & Add to Cart */}
                            <div className="flex gap-4">
                                <div className="flex items-center border border-gray-200 w-32">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="w-10 h-12 flex items-center justify-center hover:bg-gray-50"
                                    >
                                        -
                                    </button>
                                    <span className="flex-1 text-center font-medium">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="w-10 h-12 flex items-center justify-center hover:bg-gray-50"
                                    >
                                        +
                                    </button>
                                </div>
                                <button
                                    onClick={() => addToCart(product, selectedSize, quantity)}
                                    className="flex-1 bg-black text-white font-medium hover:bg-gray-800 transition-colors h-12"
                                >
                                    Add to Cart - ${(product.price * quantity).toFixed(2)}
                                </button>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-4 pt-8">
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <Truck className="w-5 h-5" />
                                <span>Free shipping over $100</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-600">
                                <ShieldCheck className="w-5 h-5" />
                                <span>30-day return policy</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
