import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaUniversity } from 'react-icons/fa';

const HeroSection = () => {
    const heroVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const floatAnimation = {
        y: [0, -20, 0],
        transition: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
        }
    };

    return (
        <section className="relative py-16 md:py-24 bg-gradient-to-r from-primary/10 to-secondary/10 overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-10 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"
                    animate={floatAnimation}
                />
                <motion.div
                    className="absolute bottom-10 right-10 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
                    animate={{
                        ...floatAnimation,
                        transition: { ...floatAnimation.transition, delay: 2 }
                    }}
                />
            </div>

            <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={heroVariants}
                    initial="hidden"
                    animate="visible"
                    className="text-center max-w-4xl mx-auto"
                >
                    <div className="inline-flex items-center justify-center gap-3 mb-4">
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                            <FaUniversity className="text-3xl text-secondary" />
                        </motion.div>
                        <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-primary font-bold">
                            Campus & <span className="text-secondary">Facilities</span>
                        </h1>
                    </div>
                    
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="font-body text-lg md:text-xl text-gray-700 mb-6"
                    >
                        A world-class learning environment designed for excellence
                    </motion.p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="flex items-center gap-2 text-gray-600"
                        >
                            <FaMapMarkerAlt className="text-secondary" />
                            <span className="font-body">Premier Campus, Islamabad</span>
                        </motion.div>
                        <div className="h-4 w-0.5 bg-gray-300 hidden sm:block"></div>
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-gray-600"
                        >
                            <span className="font-body">25+ Acres • Est. 1995</span>
                        </motion.div>
                    </div>
                    
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "96px" }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="h-1 w-24 bg-secondary mx-auto mt-6"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;