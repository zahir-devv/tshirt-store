import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-50 border-t border-gray-100 pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tighter">MINIMAL.</h3>
                        <p className="text-gray-500 max-w-xs">
                            Premium t-shirts designed for the modern minimalist. Quality materials, timeless cuts.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Shop</h4>
                        <ul className="space-y-2 text-gray-500">
                            <li><a href="#" className="hover:text-black">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-black">Best Sellers</a></li>
                            <li><a href="#" className="hover:text-black">Accessories</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
                        <ul className="space-y-2 text-gray-500">
                            <li><a href="#" className="hover:text-black">FAQ</a></li>
                            <li><a href="#" className="hover:text-black">Shipping</a></li>
                            <li><a href="#" className="hover:text-black">Returns</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">© 2025 Minimal Store. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
