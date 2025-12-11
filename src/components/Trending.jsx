import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ProductCard from './ProductCard';

const TRENDING_PRODUCTS = [
    {
        id: 5,
        name: "Vintage Wash Tee",
        price: 48,
        category: "Streetwear",
        image: "/tshirt-black.png"
    },
    {
        id: 6,
        name: "Boxy Fit Pocket Tee",
        price: 52,
        category: "Premium",
        image: "/tshirt-black.png"
    },
    {
        id: 7,
        name: "Long Sleeve Essential",
        price: 60,
        category: "Essentials",
        image: "/tshirt-black.png"
    },
    {
        id: 8,
        name: "Graphic Print Tee",
        price: 55,
        category: "Streetwear",
        image: "/tshirt-black.png"
    },
    {
        id: 9,
        name: "Cropped Silhouette",
        price: 45,
        category: "Essentials",
        image: "/tshirt-black.png"
    }
];

const Trending = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-50%"]);

    return (
        <section ref={targetRef} className="bg-white py-24 relative h-[300vh]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div className="absolute top-12 left-4 md:left-12 z-10">
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-gray-900">
                        Trending <br /> Now
                    </h2>
                </div>

                <motion.div style={{ x }} className="flex gap-8 pl-[20vw] md:pl-[30vw]">
                    {TRENDING_PRODUCTS.map((product) => (
                        <div key={product.id} className="min-w-[300px] md:min-w-[400px]">
                            <ProductCard {...product} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Trending;
