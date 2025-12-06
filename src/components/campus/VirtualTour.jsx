import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaPause, FaExpand, FaStepForward, FaStepBackward, FaMap } from 'react-icons/fa';

const VirtualTour = () => {
    const [isPlaying, setIsPlaying] = useState(false);

    const tourSpots = [
        {
            id: 1,
            title: "Academic Block",
            description: "Interactive classrooms and learning spaces",
            image: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=800"
        },
        {
            id: 2,
            title: "Sports Complex",
            description: "Indoor and outdoor sports facilities",
            image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=800"
        },
        {
            id: 3,
            title: "Library",
            description: "Digital and physical resource center",
            image: "https://images.unsplash.com/photo-1577896335452-fa594676bc9a?q=80&w=800"
        },
        {
            id: 4,
            title: "Science Labs",
            description: "Modern laboratories for practical learning",
            image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 12
            }
        }
    };

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto"
                >
                    {/* Section Header */}
                    <motion.div variants={itemVariants} className="text-center mb-12">
                        <h2 className="font-heading text-3xl md:text-4xl text-primary font-bold mb-4">
                            Virtual <span className="text-secondary">Campus Tour</span>
                        </h2>
                        <p className="font-body text-gray-600 text-lg max-w-3xl mx-auto">
                            Experience our campus from anywhere in the world
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Virtual Tour Player */}
                        <motion.div
                            variants={itemVariants}
                            className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-2xl"
                        >
                            {/* Video Placeholder */}
                            <div className="aspect-video bg-gradient-to-br from-gray-900 to-black relative">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                                            <FaPlay className="text-3xl text-white" />
                                        </div>
                                        <h3 className="font-heading text-2xl font-bold mb-2">360° Virtual Tour</h3>
                                        <p className="font-body opacity-90">Click play to start the tour</p>
                                    </div>
                                </div>

                                {/* Controls */}
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <motion.button
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white"
                                                onClick={() => setIsPlaying(!isPlaying)}
                                            >
                                                {isPlaying ? <FaPause /> : <FaPlay />}
                                            </motion.button>
                                            <div className="flex items-center gap-2">
                                                <FaStepBackward className="text-white/70" />
                                                <FaStepForward className="text-white/70" />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FaMap className="text-white/70" />
                                            <FaExpand className="text-white/70" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Tour Spots List */}
                        <motion.div variants={itemVariants} className="space-y-4">
                            {tourSpots.map((spot) => (
                                <motion.div
                                    key={spot.id}
                                    whileHover={{ x: 5 }}
                                    className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer"
                                >
                                    <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden">
                                        <img
                                            src={spot.image}
                                            alt={spot.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <h4 className="font-heading font-bold text-primary mb-1">
                                            {spot.title}
                                        </h4>
                                        <p className="font-body text-gray-600 text-sm">
                                            {spot.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>


                </motion.div>
            </div>
        </section>
    );
};

export default VirtualTour;