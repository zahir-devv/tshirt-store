import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { setIsCartOpen, cartCount } = useCart();

    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-bold text-gray-900 tracking-tighter">
                            MINIMAL.
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link to="/" className="text-gray-600 hover:text-black transition-colors">Home</Link>
                        <Link to="/shop" className="text-gray-600 hover:text-black transition-colors">Shop</Link>
                        <Link to="/about" className="text-gray-600 hover:text-black transition-colors">About</Link>
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-4">
                        <button
                            className="text-gray-600 hover:text-black relative"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingBag className="h-6 w-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                        <button
                            className="md:hidden text-gray-600 hover:text-black"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" className="block px-3 py-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-md">Home</Link>
                        <Link to="/shop" className="block px-3 py-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-md">Shop</Link>
                        <Link to="/about" className="block px-3 py-2 text-gray-600 hover:text-black hover:bg-gray-50 rounded-md">About</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
