import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Leaf, RefreshCw } from 'lucide-react';

const FEATURES = [
    {
        icon: Truck,
        title: "Free Worldwide Shipping",
        description: "On all orders over $150. Tracked and insured delivery."
    },
    {
        icon: ShieldCheck,
        title: "Lifetime Quality Guarantee",
        description: "We stand by our quality. If it fails, we replace it."
    },
    {
        icon: Leaf,
        title: "100% Sustainable Cotton",
        description: "Ethically sourced and produced with minimal environmental impact."
    },
    {
        icon: RefreshCw,
        title: "30-Day Returns",
        description: "Not perfect? Return it within 30 days for a full refund."
    }
];

const Features = () => {
    return (
        <section className="py-24 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {FEATURES.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="text-center group"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-50 mb-6 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                                <feature.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
