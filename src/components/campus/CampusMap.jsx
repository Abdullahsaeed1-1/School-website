import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCar, FaWalking, FaBus, FaParking } from 'react-icons/fa';

const CampusMap = () => {
    const [activeLocation, setActiveLocation] = useState('main-gate');

    const locations = {
        'main-gate': {
            name: "Main Entrance",
            description: "Primary entry point with security checkpoint",
            icon: <FaMapMarkerAlt />,
            color: "bg-blue-500",
            coordinates: "top-1/4 left-1/4"
        },
        'parking': {
            name: "Parking Area",
            description: "Designated parking for staff and visitors",
            icon: <FaParking />,
            color: "bg-green-500",
            coordinates: "bottom-1/3 left-1/3"
        },
        'academic': {
            name: "Academic Block",
            description: "Main teaching and learning facilities",
            icon: <FaMapMarkerAlt />,
            color: "bg-purple-500",
            coordinates: "top-1/2 left-1/2"
        },
        'sports': {
            name: "Sports Complex",
            description: "Indoor and outdoor sports facilities",
            icon: <FaWalking />,
            color: "bg-orange-500",
            coordinates: "bottom-1/4 right-1/4"
        },
        'library': {
            name: "Central Library",
            description: "Digital and physical resource center",
            icon: <FaMapMarkerAlt />,
            color: "bg-red-500",
            coordinates: "top-1/3 right-1/3"
        }
    };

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
        <section className="py-16 bg-gradient-to-b from-white to-light">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto"
                >
                    {/* Section Heading */}
                    <motion.div variants={itemVariants} className="text-center mb-12">
                        <h2 className="font-heading text-3xl md:text-4xl text-primary font-bold mb-4">
                            Campus <span className="text-secondary">Map & Directions</span>
                        </h2>
                        <p className="font-body text-gray-600 text-lg max-w-3xl mx-auto">
                            Navigate our expansive campus with ease
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Map Visualization */}
                        <motion.div
                            variants={itemVariants}
                            className="relative bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 h-96 lg:h-auto"
                        >
                            {/* Map Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50"></div>
                            
                            {/* Campus Buildings Visualization */}
                            <div className="absolute inset-4">
                                {/* Main Building */}
                                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white rounded-lg shadow-lg border-2 border-primary"></div>
                                {/* Library */}
                                <div className="absolute top-1/3 right-1/3 w-24 h-36 bg-white rounded-lg shadow-lg border-2 border-purple-500"></div>
                                {/* Sports Complex */}
                                <div className="absolute bottom-1/4 right-1/4 w-40 h-24 bg-white rounded-lg shadow-lg border-2 border-orange-500"></div>
                                {/* Parking */}
                                <div className="absolute bottom-1/3 left-1/3 w-48 h-16 bg-white rounded-lg shadow-lg border-2 border-green-500"></div>
                                
                                {/* Location Markers */}
                                {Object.entries(locations).map(([key, location]) => (
                                    <motion.button
                                        key={key}
                                        onClick={() => setActiveLocation(key)}
                                        className={`absolute ${location.coordinates} transform -translate-x-1/2 -translate-y-1/2`}
                                        whileHover={{ scale: 1.2 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <div className={`w-8 h-8 rounded-full ${location.color} flex items-center justify-center text-white shadow-lg ${activeLocation === key ? 'ring-4 ring-opacity-30 ring-current' : ''}`}>
                                            {location.icon}
                                        </div>
                                    </motion.button>
                                ))}
                            </div>

                            {/* Legend */}
                            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-sm">
                                <div className="flex flex-wrap gap-2 justify-center">
                                    {Object.entries(locations).map(([key, location]) => (
                                        <button
                                            key={key}
                                            onClick={() => setActiveLocation(key)}
                                            className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm ${activeLocation === key ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <div className={`w-2 h-2 rounded-full ${location.color}`}></div>
                                            {location.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Location Details & Directions */}
                        <motion.div variants={itemVariants} className="space-y-6">
                            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-10 h-10 rounded-full ${locations[activeLocation].color} flex items-center justify-center text-white`}>
                                        {locations[activeLocation].icon}
                                    </div>
                                    <div>
                                        <h3 className="font-heading text-xl font-bold text-primary">
                                            {locations[activeLocation].name}
                                        </h3>
                                        <p className="font-body text-gray-600">
                                            {locations[activeLocation].description}
                                        </p>
                                    </div>
                                </div>

                                {/* Directions */}
                                <div className="space-y-4">
                                    <h4 className="font-heading font-bold text-gray-800">Getting Here:</h4>
                                    
                                    <div className="flex items-start gap-3">
                                        <FaCar className="text-secondary mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="font-body font-semibold text-gray-700">By Car</p>
                                            <p className="font-body text-gray-600 text-sm">
                                                From Islamabad Airport: Take Airport Road to Srinagar Highway, exit at Ali Public School
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FaBus className="text-secondary mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="font-body font-semibold text-gray-700">Public Transport</p>
                                            <p className="font-body text-gray-600 text-sm">
                                                Bus routes: 101, 205, 308. Nearest metro station: Blue Line Station 5
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <FaWalking className="text-secondary mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="font-body font-semibold text-gray-700">On Campus</p>
                                            <p className="font-body text-gray-600 text-sm">
                                                5-minute walk from main gate, follow signs to {locations[activeLocation].name}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Parking Info */}
                                <div className="mt-6 pt-4 border-t border-gray-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <FaParking className="text-green-500" />
                                        <span className="font-body font-semibold text-gray-700">Parking Information</span>
                                    </div>
                                    <p className="font-body text-gray-600 text-sm">
                                        Ample parking available for visitors. Security personnel will guide you to designated parking areas.
                                    </p>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 text-center">
                                    <div className="font-heading text-2xl font-bold text-primary">25+</div>
                                    <div className="font-body text-gray-600 text-sm">Acres Campus</div>
                                </div>
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 text-center">
                                    <div className="font-heading text-2xl font-bold text-primary">500+</div>
                                    <div className="font-body text-gray-600 text-sm">Parking Spaces</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CampusMap;