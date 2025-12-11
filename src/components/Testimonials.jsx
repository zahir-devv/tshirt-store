import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const TESTIMONIALS = [
    {
        id: 1,
        text: "The quality of these tees is unmatched. The fit is perfect and the fabric feels incredibly premium. Definitely my new go-to for basics.",
        author: "Alex M.",
        role: "Verified Buyer"
    },
    {
        id: 2,
        text: "I love the minimalist aesthetic. It's hard to find simple, high-quality clothing that doesn't scream a brand name. This is exactly what I was looking for.",
        author: "Sarah J.",
        role: "Fashion Blogger"
    },
    {
        id: 3,
        text: "Super fast shipping and the packaging was eco-friendly. The oversized fit is exactly as described. Highly recommend!",
        author: "David K.",
        role: "Verified Buyer"
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    };

    return (
        <section className="bg-gray-900 py-24 text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <Quote className="w-12 h-12 mx-auto mb-6 text-gray-500" />
                    <h2 className="text-3xl font-bold tracking-tight">What People Are Saying</h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <div className="overflow-hidden">
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5 }}
                                className="text-center px-4"
                            >
                                <p className="text-xl md:text-3xl font-light leading-relaxed mb-8">
                                    "{TESTIMONIALS[currentIndex].text}"
                                </p>
                                <div>
                                    <p className="font-bold text-lg">{TESTIMONIALS[currentIndex].author}</p>
                                    <p className="text-gray-500 text-sm">{TESTIMONIALS[currentIndex].role}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-center gap-4 mt-12">
                        <button
                            onClick={prev}
                            className="p-2 rounded-full border border-gray-700 hover:bg-white hover:text-black transition-colors"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={next}
                            className="p-2 rounded-full border border-gray-700 hover:bg-white hover:text-black transition-colors"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
