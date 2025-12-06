import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaUserTie } from 'react-icons/fa';

const LeadershipSection = () => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
    const controls = useAnimation();

    useEffect(() => {
        if (inView) controls.start("visible");
    }, [controls, inView]);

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
                stiffness: 120,
                damping: 12
            }
        }
    };

    return (
        <section ref={ref} className="py-12 md:py-16 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={controls}
                    className="max-w-6xl mx-auto"
                >
                    <motion.div variants={itemVariants} className="text-center mb-10">
                        <div className="inline-flex items-center justify-center gap-3 mb-3">
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <FaUserTie className="text-2xl text-secondary" />
                            </motion.div>
                            <h2 className="font-heading text-2xl md:text-3xl text-primary font-bold">
                                Leadership Message
                            </h2>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={itemVariants}
                        className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-6 md:p-8 shadow-lg border border-secondary/20"
                    >
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            <div className="md:w-1/3">
                                <motion.div
                                    className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg"
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <FaUserTie className="text-4xl text-white" />
                                </motion.div>
                                <div className="text-center mt-3">
                                    <h3 className="font-heading text-lg font-bold text-primary">
                                        Mr. Ali Ahmed
                                    </h3>
                                    <p className="font-body text-primary/80 text-sm">
                                        Founder & Chairman
                                    </p>
                                </div>
                            </div>
                            <div className="md:w-2/3">
                                <blockquote className="font-body text-base text-primary/90 italic leading-relaxed">
                                    "At Ali Public School Premier, we believe education is not just about academic excellence
                                    but about nurturing compassionate, responsible, and innovative global citizens."
                                </blockquote>
                                <div className="mt-4 pt-3 border-t border-secondary/20">
                                    <p className="font-body text-primary/80 text-sm">
                                        Under visionary leadership, evolving while staying true to core values of integrity and excellence.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default LeadershipSection;