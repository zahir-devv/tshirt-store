import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
    const marqueeVariants = {
        animate: {
            x: [0, -1035],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 20,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <div className="relative w-full overflow-hidden bg-black py-4 border-y border-gray-800">
            <motion.div
                className="flex whitespace-nowrap"
                variants={marqueeVariants}
                animate="animate"
            >
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="text-white text-lg font-bold uppercase tracking-widest mx-8">
                        Free Shipping Worldwide • New Collection Out Now • Sustainable Materials •
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default Marquee;
