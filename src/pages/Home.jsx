import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Marquee from '../components/Marquee';
import Lookbook from '../components/Lookbook';
import Testimonials from '../components/Testimonials';
import Features from '../components/Features';
import Trending from '../components/Trending';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURED_PRODUCTS = [
    {
        id: 1,
        name: "Classic Black Tee",
        price: 45,
        category: "Essentials",
        image: "/tshirt-black.png"
    },
    {
        id: 2,
        name: "Heavyweight Cotton Tee",
        price: 55,
        category: "Premium",
        image: "/tshirt-black.png"
    },
    {
        id: 3,
        name: "Oversized Fit Tee",
        price: 48,
        category: "Streetwear",
        image: "/tshirt-black.png"
    },
    {
        id: 4,
        name: "Signature Crew Neck",
        price: 42,
        category: "Essentials",
        image: "/tshirt-black.png"
    }
];

const CATEGORIES = [
    {
        id: 1,
        name: "Essentials",
        image: "/cat-essentials.png",
        link: "/shop?category=Essentials"
    },
    {
        id: 2,
        name: "Oversized",
        image: "/cat-oversized.png",
        link: "/shop?category=Streetwear"
    },
    {
        id: 3,
        name: "Accessories",
        image: "/cat-accessories.png",
        link: "/shop?category=Accessories"
    }
];

const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const Home = () => {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    return (
        <div className="bg-white">
            <Hero />
            <Marquee />

            {/* Featured Products */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeInUp}
                    className="flex justify-between items-end mb-12"
                >
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Latest Drops</h2>
                        <p className="mt-2 text-gray-500">New arrivals for the season.</p>
                    </div>
                    <Link to="/shop" className="text-black font-medium hover:underline underline-offset-4">
                        View All
                    </Link>
                </motion.div>

                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 xl:gap-x-8"
                >
                    {FEATURED_PRODUCTS.map((product) => (
                        <motion.div key={product.id} variants={fadeInUp}>
                            <ProductCard {...product} />
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* Categories Section */}
            <section className="bg-gray-50 py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight mb-4">Shop by Category</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Curated collections for every style.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {CATEGORIES.map((category) => (
                            <motion.div
                                key={category.id}
                                variants={fadeInUp}
                                className="group relative h-96 overflow-hidden cursor-pointer"
                            >
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors z-10" />
                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-white">
                                    <h3 className="text-2xl font-bold tracking-wider mb-4">{category.name}</h3>
                                    <Link
                                        to={category.link}
                                        className="border border-white px-6 py-2 text-sm font-medium hover:bg-white hover:text-black transition-colors"
                                    >
                                        Explore
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <Lookbook />

            <Trending />

            <Testimonials />

            {/* Philosophy Section */}
            <section className="relative py-32 overflow-hidden">
                <div className="absolute inset-0">
                    <motion.div style={{ y }} className="w-full h-[120%] -top-[10%] relative">
                        <img
                            src="/philosophy.png"
                            alt="Background"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                    <div className="absolute inset-0 bg-white/90" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tighter">
                                Less is <br />
                                <span className="text-gray-400">Everything.</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                We believe that true style lies in simplicity. Our garments are stripped back to the essentials,
                                focusing on perfect cuts, premium fabrics, and timeless silhouettes that never go out of style.
                            </p>
                            <Link
                                to="/about"
                                className="inline-flex items-center text-black font-semibold hover:underline underline-offset-4"
                            >
                                Read our Story <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative h-[600px] bg-gray-200"
                        >
                            <img
                                src="/cat-oversized.png"
                                alt="Philosophy"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            <Features />

            {/* Newsletter */}
            <section className="bg-black text-white py-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
                >
                    <h2 className="text-3xl font-bold mb-6">Join the Movement</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                        Sign up for our newsletter to receive exclusive offers, early access to new drops, and more.
                    </p>
                    <form className="max-w-md mx-auto flex gap-4">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 bg-transparent border border-gray-700 px-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                        />
                        <button className="bg-white text-black px-8 py-3 font-medium hover:bg-gray-200 transition-colors">
                            Subscribe
                        </button>
                    </form>
                </motion.div>
            </section>
        </div>
    );
};

export default Home;
