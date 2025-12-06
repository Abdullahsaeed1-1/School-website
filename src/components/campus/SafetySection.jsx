import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaUserShield, FaFirstAid, FaVideo, FaLock, FaBell } from 'react-icons/fa';

const SafetySection = () => {
    const safetyFeatures = [
        {
            icon: <FaVideo />,
            title: "CCTV Surveillance",
            description: "24/7 monitored CCTV cameras covering entire campus",
            color: "from-blue-500 to-cyan-400"
        },
        {
            icon: <FaLock />,
            title: "Access Control",
            description: "Biometric entry systems and secure gates",
            color: "from-green-500 to-emerald-400"
        },
        {
            icon: <FaUserShield />,
            title: "Security Personnel",
            description: "Trained security staff present at all times",
            color: "from-purple-500 to-violet-400"
        },
        {
            icon: <FaFirstAid />,
            title: "Medical Facilities",
            description: "On-campus clinic with trained medical staff",
            color: "from-orange-500 to-amber-400"
        },
        {
            icon: <FaBell />,
            title: "Emergency Systems",
            description: "Emergency alarms and communication systems",
            color: "from-red-500 to-pink-400"
        },
        {
            icon: <FaShieldAlt />,
            title: "Safety Protocols",
            description: "Regular safety drills and training programs",
            color: "from-indigo-500 to-purple-400"
        }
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
        <section className="py-16 bg-gradient-to-b from-white to-light">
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
                        <div className="inline-flex items-center justify-center gap-3 mb-4">
                            <FaShieldAlt className="text-3xl text-secondary" />
                            <h2 className="font-heading text-3xl md:text-4xl text-primary font-bold">
                                Safety & <span className="text-secondary">Safeguarding</span>
                            </h2>
                        </div>
                        <p className="font-body text-gray-600 text-lg max-w-3xl mx-auto">
                            Our top priority is creating a secure environment for every student
                        </p>
                    </motion.div>

                    {/* Safety Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {safetyFeatures.map((feature, index) => (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                custom={index}
                                whileHover={{ y: -8 }}
                                className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                            >
                                <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}>
                                    <div className="text-xl text-white">
                                        {feature.icon}
                                    </div>
                                </div>
                                <h3 className="font-heading text-xl font-bold text-primary mb-2">
                                    {feature.title}
                                </h3>
                                <p className="font-body text-gray-600">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Safety Statistics */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12"
                    >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { value: "100%", label: "Staff Verified", icon: <FaUserShield /> },
                                { value: "24/7", label: "Security Coverage", icon: <FaVideo /> },
                                { value: "50+", label: "CCTV Cameras", icon: <FaVideo /> },
                                { value: "0", label: "Major Incidents", icon: <FaShieldAlt /> }
                            ].map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="font-body text-gray-700">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Safety Message */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-12 text-center"
                    >
                        <div className="bg-white rounded-xl p-8 shadow-lg max-w-3xl mx-auto">
                            <h3 className="font-heading text-2xl font-bold text-primary mb-4">
                                Our Safety Commitment
                            </h3>
                            <p className="font-body text-gray-700 mb-6">
                                At Ali Public School Premier, we maintain the highest standards of safety and security. 
                                Our comprehensive safeguarding policies ensure that every student learns in a protected, 
                                nurturing environment conducive to academic and personal growth.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                {[
                                    "Regular safety audits",
                                    "Staff training programs",
                                    "Parent communication protocols",
                                    "Emergency response plans"
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full"
                                    >
                                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                                        <span className="font-body text-gray-700">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default SafetySection;