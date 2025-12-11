import React from 'react';
import { motion } from 'framer-motion';

const Lookbook = () => {
    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tighter mb-6">
                        THE <br /> LOOKBOOK
                    </h2>
                    <p className="text-gray-500 max-w-sm">
                        Visual stories from our latest campaign.
                        Exploring the intersection of comfort and style.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 h-auto md:h-[800px]">
                    {/* Large Item */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="md:col-span-7 h-[500px] md:h-full relative group overflow-hidden"
                    >
                        <img
                            src="/lookbook-1.png"
                            alt="Fabric Detail"
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute bottom-8 left-8 text-white">
                            <p className="text-sm font-mono mb-2">01 — TEXTURE</p>
                            <h3 className="text-2xl font-bold">Premium Cotton</h3>
                        </div>
                    </motion.div>

                    {/* Right Column */}
                    <div className="md:col-span-5 flex flex-col gap-4 md:gap-8 h-full">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="flex-1 relative group overflow-hidden"
                        >
                            <img
                                src="/cat-oversized.png"
                                alt="Street Style"
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                            <div className="absolute bottom-8 left-8 text-white">
                                <p className="text-sm font-mono mb-2">02 — SILHOUETTE</p>
                                <h3 className="text-2xl font-bold">Oversized Fit</h3>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="flex-1 bg-gray-100 flex items-center justify-center p-8 text-center relative group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-gray-900 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                            <div className="relative z-10 group-hover:text-white transition-colors duration-300">
                                <h3 className="text-3xl font-bold mb-4">Minimalist <br /> Design</h3>
                                <p className="text-gray-500 group-hover:text-gray-300">
                                    Stripped back to the essential.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Lookbook;
