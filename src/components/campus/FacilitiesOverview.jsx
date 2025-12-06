import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    FaChalkboardTeacher, 
    FaFlask, 
    FaBook, 
    FaRunning,
    FaTree,
    FaWifi,
    FaUsers,
    FaCamera
} from 'react-icons/fa';

const FacilitiesOverview = () => {
    const [activeTab, setActiveTab] = useState('classrooms');

    const facilities = {
        classrooms: {
            title: "Smart Classrooms",
            icon: <FaChalkboardTeacher />,
            color: "from-blue-500 to-cyan-400",
            features: [
                "Interactive smart boards",
                "Air-conditioned environment",
                "Optimal natural lighting",
                "Digital learning tools",
                "Comfortable seating",
                "Audio-visual equipment"
            ],
            image: "https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=800"
        },
        labs: {
            title: "Science Laboratories",
            icon: <FaFlask />,
            color: "from-green-500 to-emerald-400",
            features: [
                "Modern science equipment",
                "Computer labs",
                "Physics/Chemistry/Bio labs",
                "Research facilities",
                "Safety equipment",
                "Experiment stations"
            ],
            image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800"
        },
        library: {
            title: "Digital Library",
            icon: <FaBook />,
            color: "from-purple-500 to-violet-400",
            features: [
                "10,000+ physical books",
                "Digital resources",
                "Reading zones",
                "Research computers",
                "Group study rooms",
                "Quiet study areas"
            ],
            image: "https://images.unsplash.com/photo-1577896335452-fa594676bc9a?q=80&w=800"
        },
        sports: {
            title: "Sports Facilities",
            icon: <FaRunning />,
            color: "from-orange-500 to-amber-400",
            features: [
                "Olympic-size swimming pool",
                "Indoor sports complex",
                "Football/cricket grounds",
                "Tennis/basketball courts",
                "Gymnasium",
                "Athletics track"
            ],
            image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w-800"
        }
    };

    const tabs = [
        { id: 'classrooms', label: 'Classrooms', icon: <FaChalkboardTeacher /> },
        { id: 'labs', label: 'Laboratories', icon: <FaFlask /> },
        { id: 'library', label: 'Library', icon: <FaBook /> },
        { id: 'sports', label: 'Sports', icon: <FaRunning /> }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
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
                    {/* Section Heading */}
                    <motion.div variants={itemVariants} className="text-center mb-12">
                        <h2 className="font-heading text-3xl md:text-4xl text-primary font-bold mb-4">
                            World-Class <span className="text-secondary">Facilities</span>
                        </h2>
                        <p className="font-body text-gray-600 text-lg max-w-3xl mx-auto">
                            State-of-the-art infrastructure designed for holistic development
                        </p>
                    </motion.div>

                    {/* Tabs Navigation */}
                    <motion.div 
                        variants={itemVariants}
                        className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8"
                    >
                        {tabs.map((tab) => (
                            <motion.button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-300 ${activeTab === tab.id ? 'bg-secondary text-white shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <span className="text-lg">{tab.icon}</span>
                                <span className="font-semibold">{tab.label}</span>
                            </motion.button>
                        ))}
                    </motion.div>

                    {/* Active Tab Content */}
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            {/* Image Section */}
                            <div className="relative h-64 lg:h-full overflow-hidden">
                                <motion.img
                                    src={facilities[activeTab].image}
                                    alt={facilities[activeTab].title}
                                    className="w-full h-full object-cover"
                                    initial={{ scale: 1.1 }}
                                    animate={{ scale: 1 }}
                                    transition={{ duration: 0.7 }}
                                />
                                <div className={`absolute inset-0 bg-gradient-to-r ${facilities[activeTab].color} opacity-10`}></div>
                            </div>

                            {/* Content Section */}
                            <div className="p-6 md:p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${facilities[activeTab].color} flex items-center justify-center`}>
                                        <div className="text-xl text-white">
                                            {facilities[activeTab].icon}
                                        </div>
                                    </div>
                                    <h3 className="font-heading text-2xl font-bold text-primary">
                                        {facilities[activeTab].title}
                                    </h3>
                                </div>

                                <p className="font-body text-gray-600 mb-6">
                                    Experience our {facilities[activeTab].title.toLowerCase()} featuring cutting-edge technology and design for optimal learning.
                                </p>

                                {/* Features List */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {facilities[activeTab].features.map((feature, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-center gap-2"
                                        >
                                            <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${facilities[activeTab].color}`}></div>
                                            <span className="font-body text-gray-700 text-sm">
                                                {feature}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Stats */}
                                <div className="mt-8 pt-6 border-t border-gray-100">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center">
                                            <div className="font-heading text-2xl font-bold text-primary">50+</div>
                                            <div className="font-body text-gray-600 text-sm">Rooms</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="font-heading text-2xl font-bold text-primary">24/7</div>
                                            <div className="font-body text-gray-600 text-sm">Access</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Additional Facilities */}
                    <motion.div 
                        variants={containerVariants}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
                    >
                        {[
                            { icon: <FaTree />, label: "Green Spaces", count: "5 Acres" },
                            { icon: <FaWifi />, label: "Wi-Fi Campus", count: "High Speed" },
                            { icon: <FaUsers />, label: "Auditorium", count: "500 Seats" },
                            { icon: <FaCamera />, label: "Security", count: "CCTV 24/7" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                whileHover={{ y: -5 }}
                                className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300"
                            >
                                <div className="text-2xl text-secondary mb-2">
                                    {item.icon}
                                </div>
                                <div className="font-heading text-lg font-bold text-primary">
                                    {item.count}
                                </div>
                                <div className="font-body text-gray-600 text-sm">
                                    {item.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default FacilitiesOverview;