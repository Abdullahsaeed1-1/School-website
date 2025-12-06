import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaCamera, FaExpand } from 'react-icons/fa';

const PhotoGallery = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', label: 'All Photos' },
        { id: 'academic', label: 'Academic' },
        { id: 'sports', label: 'Sports' },
        { id: 'campus', label: 'Campus' },
        { id: 'events', label: 'Events' }
    ];

    const galleryImages = [
        {
            id: 1,
            src: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1200",
            category: 'academic',
            title: 'Modern Classrooms',
            description: 'Interactive smart classrooms with digital learning tools'
        },
        {
            id: 2,
            src: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200",
            category: 'academic',
            title: 'Science Laboratory',
            description: 'State-of-the-art science labs for practical learning'
        },
        {
            id: 3,
            src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800",
            category: 'academic',
            title: 'Digital Library',
            description: 'Resource center with digital and physical books'
        },
        {
            id: 4,
            src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1200",
            category: 'sports',
            title: 'Sports Complex',
            description: 'Indoor sports facilities and gymnasium'
        },
        {
            id: 5,
            src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200",
            category: 'campus',
            title: 'Campus Grounds',
            description: 'Beautiful green spaces and outdoor areas'
        },
        {
            id: 6,
            src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200",
            category: 'events',
            title: 'Annual Sports Day',
            description: 'Students participating in various sports events'
        },
        {
            id: 7,
            src: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?q=80&w=1200",
            category: 'academic',
            title: 'Computer Lab',
            description: 'High-tech computer lab with latest technology'
        },
        {
            id: 8,
            src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1200",
            category: 'campus',
            title: 'Campus Architecture',
            description: 'Modern architecture blending with natural surroundings'
        }
    ];

    const filteredImages = activeCategory === 'all'
        ? galleryImages
        : galleryImages.filter(img => img.category === activeCategory);

    const handleImageClick = (image) => {
        setSelectedImage(image);
    };

    const handleNext = () => {
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
        const nextIndex = (currentIndex + 1) % filteredImages.length;
        setSelectedImage(filteredImages[nextIndex]);
    };

    const handlePrev = () => {
        const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
        const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
        setSelectedImage(filteredImages[prevIndex]);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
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
                    {/* Gallery Header */}
                    <motion.div variants={itemVariants} className="text-center mb-8">
                        <div className="inline-flex items-center justify-center gap-3 mb-4">
                            <FaCamera className="text-3xl text-secondary" />
                            <h2 className="font-heading text-3xl md:text-4xl text-primary font-bold">
                                Campus <span className="text-secondary">Gallery</span>
                            </h2>
                        </div>
                        <p className="font-body text-gray-600 text-lg max-w-3xl mx-auto mb-8">
                            Explore our state-of-the-art facilities through pictures
                        </p>
                    </motion.div>

                    {/* Category Filters */}
                    <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-8">
                        {categories.map((category) => (
                            <motion.button
                                key={category.id}
                                onClick={() => setActiveCategory(category.id)}
                                className={`px-4 py-2 rounded-full transition-all duration-300 ${activeCategory === category.id ? 'bg-secondary text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {category.label}
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* Gallery Grid */}
                    <motion.div
                        variants={containerVariants}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                    >
                        {filteredImages.map((image, index) => (
                            <motion.div
                                key={image.id}
                                variants={itemVariants}
                                custom={index}
                                className="group relative overflow-hidden rounded-xl cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                                whileHover={{ y: -5 }}
                                onClick={() => handleImageClick(image)}
                            >
                                {/* Image Container */}
                                <div className="aspect-square overflow-hidden">
                                    <motion.img
                                        src={image.src}
                                        alt={image.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        whileHover={{ scale: 1.1 }}
                                    />
                                </div>

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                        <h3 className="font-heading text-lg font-bold mb-1">{image.title}</h3>
                                        <p className="font-body text-sm opacity-90">{image.description}</p>
                                    </div>

                                    {/* Expand Icon */}
                                    <div className="absolute top-4 right-4">
                                        <FaExpand className="text-white text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </div>
                                </div>

                                {/* Category Badge */}
                                <div className="absolute top-4 left-4">
                                    <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-800">
                                        {image.category.charAt(0).toUpperCase() + image.category.slice(1)}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* View More Button */}
                    <motion.div
                        variants={itemVariants}
                        className="text-center mt-12"
                    >
                        <motion.button
                            className="inline-flex items-center gap-2 bg-secondary text-white font-bold px-8 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaCamera />
                            View Full Gallery
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            className="relative max-w-4xl max-h-[90vh] w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Navigation Buttons */}
                            <button
                                onClick={handlePrev}
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
                            >
                                <FaChevronLeft />
                            </button>

                            <button
                                onClick={handleNext}
                                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
                            >
                                <FaChevronRight />
                            </button>

                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedImage(null)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
                            >
                                <FaTimes />
                            </button>

                            {/* Image */}
                            <div className="rounded-lg overflow-hidden">
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.title}
                                    className="w-full h-auto max-h-[70vh] object-contain"
                                />
                            </div>

                            {/* Caption */}
                            <div className="mt-4 text-center text-white">
                                <h3 className="font-heading text-xl font-bold mb-2">{selectedImage.title}</h3>
                                <p className="font-body opacity-90">{selectedImage.description}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default PhotoGallery; 