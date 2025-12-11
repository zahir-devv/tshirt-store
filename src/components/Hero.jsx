import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative h-[80vh] w-full overflow-hidden bg-gray-900">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
                style={{ backgroundImage: "url('/hero.png')" }}
            />
            <div className="absolute inset-0 bg-black/30" /> {/* Overlay */}

            {/* Content */}
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start">
                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tighter">
                    ESSENTIAL <br />
                    MINIMALISM.
                </h1>
                <p className="text-xl text-gray-200 mb-8 max-w-md">
                    Premium cotton t-shirts designed for the modern wardrobe.
                    Simple, timeless, and built to last.
                </p>
                <Link
                    to="/shop"
                    className="group bg-white text-black px-8 py-4 text-lg font-medium hover:bg-gray-100 transition-all flex items-center gap-2"
                >
                    Shop Collection
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default Hero;
