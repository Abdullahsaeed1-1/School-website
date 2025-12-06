import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    FaQuestionCircle,
    FaChevronDown,
    FaChevronUp,
    FaArrowLeft,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaUserCheck,
    FaShieldAlt,
    FaGraduationCap,
    FaFileAlt,
    FaUniversity,
    FaBook,
    FaUsers,
    FaCalendarAlt
} from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';

const FAQs = () => {
    const [openAccordion, setOpenAccordion] = useState(null);

    const faqs = [
        {
            id: 1,
            question: "What are the school hours and academic calendar?",
            answer: "School hours are from 8:00 AM to 2:30 PM, Monday through Friday. The academic year runs from August to June, with winter and spring breaks. Detailed academic calendars are available on our parent portal.",
            icon: <FaClock className="text-[#D4AF37] text-xl" />,
            category: "General"
        },
        {
            id: 2,
            question: "What is the admission process and required documents?",
            answer: "Our admission process includes application submission, entrance assessment, parent interview, and document verification. Required documents include birth certificate, previous school records, vaccination records, and parent identification.",
            icon: <FaUserCheck className="text-[#D4AF37] text-xl" />,
            category: "Admissions"
        },
        {
            id: 3,
            question: "What safety and security measures are in place?",
            answer: "We have 24/7 security personnel, CCTV surveillance, secure entry systems, emergency response protocols, regular safety drills, and strict visitor management policies to ensure student safety at all times.",
            icon: <FaShieldAlt className="text-[#D4AF37] text-xl" />,
            category: "Safety"
        },
        {
            id: 4,
            question: "What is the student-teacher ratio?",
            answer: "We maintain a healthy student-teacher ratio of 15:1 in primary classes and 20:1 in secondary classes, ensuring personalized attention and quality education for every student.",
            icon: <FaUsers className="text-[#D4AF37] text-xl" />,
            category: "Academics"
        },
        {
            id: 5,
            question: "Are scholarships or financial aid available?",
            answer: "Yes, we offer merit-based scholarships and need-based financial aid programs. Applications are reviewed annually, and details are available through our admissions office.",
            icon: <FaGraduationCap className="text-[#D4AF37] text-xl" />,
            category: "Admissions"
        },
        {
            id: 6,
            question: "What extracurricular activities are offered?",
            answer: "We offer a wide range of extracurricular activities including sports, music, arts, drama, debate, robotics, coding clubs, community service, and various student-led initiatives.",
            icon: <FaBook className="text-[#D4AF37] text-xl" />,
            category: "Activities"
        },
        {
            id: 7,
            question: "How is academic progress communicated to parents?",
            answer: "We communicate through quarterly report cards, parent-teacher conferences, monthly progress reports, digital parent portal access, and regular email updates on student performance.",
            icon: <FaFileAlt className="text-[#D4AF37] text-xl" />,
            category: "Communication"
        },
        {
            id: 8,
            question: "What are the transportation facilities?",
            answer: "We provide safe and reliable transportation services with GPS-tracked buses, trained drivers and attendants, pick-up/drop-off points across the city, and strict safety protocols.",
            icon: <FaUniversity className="text-[#D4AF37] text-xl" />,
            category: "Facilities"
        },
        {
            id: 9,
            question: "Is there a school uniform policy?",
            answer: "Yes, we have a designated school uniform for all students. Uniform details, including seasonal variations and purchase information, are provided during admission.",
            icon: <FaCalendarAlt className="text-[#D4AF37] text-xl" />,
            category: "General"
        },
        {
            id: 10,
            question: "What technology resources are available to students?",
            answer: "Our campus features computer labs, smart classrooms, high-speed internet, digital libraries, educational software subscriptions, and a 1:1 device program for higher grades.",
            icon: <FaGraduationCap className="text-[#D4AF37] text-xl" />,
            category: "Facilities"
        },
        {
            id: 11,
            question: "How does the school support students with special needs?",
            answer: "We have a dedicated special education department with trained staff, individualized education plans, learning support, counseling services, and accommodations as needed.",
            icon: <FaUserCheck className="text-[#D4AF37] text-xl" />,
            category: "Support"
        },
        {
            id: 12,
            question: "What is the school's homework policy?",
            answer: "Homework is designed to reinforce classroom learning with age-appropriate assignments. We follow guidelines ensuring homework is meaningful, manageable, and supports learning objectives.",
            icon: <FaBook className="text-[#D4AF37] text-xl" />,
            category: "Academics"
        },
        {
            id: 13,
            question: "How can parents get involved in school activities?",
            answer: "Parents can join the Parent-Teacher Association, volunteer for events, participate in workshops, attend school functions, and contribute through various committees and initiatives.",
            icon: <FaUsers className="text-[#D4AF37] text-xl" />,
            category: "Community"
        },
        {
            id: 14,
            question: "What health and medical facilities are available?",
            answer: "We have a fully-equipped medical room with a qualified nurse, first aid training for staff, regular health check-ups, and protocols for managing illnesses and emergencies.",
            icon: <FaShieldAlt className="text-[#D4AF37] text-xl" />,
            category: "Health"
        },
        {
            id: 15,
            question: "What is the procedure for early pickup or late arrival?",
            answer: "Parents must notify the school office in advance for early pickups. For late arrivals, students should report to the office with a valid reason note from parents.",
            icon: <FaClock className="text-[#D4AF37] text-xl" />,
            category: "Procedures"
        }
    ];

    const categories = [
        "All",
        "General",
        "Admissions",
        "Academics",
        "Safety",
        "Facilities",
        "Activities",
        "Support"
    ];

    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredFaqs = selectedCategory === "All"
        ? faqs
        : faqs.filter(faq => faq.category === selectedCategory);

    const toggleAccordion = (id) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    const contactInfo = [
        {
            icon: <FiPhone className="text-[#D4AF37] text-2xl" />,
            title: "Call Us",
            detail: "+92 300 123 4567",
            description: "Available 8 AM - 4 PM, Monday to Friday"
        },
        {
            icon: <FiMail className="text-[#D4AF37] text-2xl" />,
            title: "Email Us",
            detail: "info@alipublicschool.edu.pk",
            description: "Response within 24 hours"
        },
        {
            icon: <FaClock className="text-[#D4AF37] text-2xl" />,
            title: "Visit Office",
            detail: "University Town, Peshawar",
            description: "Appointments recommended"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#F4F4F4] to-white">
            {/* Header Section */}
            <div className="relative bg-gradient-to-r from-[#0A192F] via-[#0c2041] to-[#0A192F] text-white py-20 px-4 md:px-8 overflow-hidden">
                {/* Animated background elements */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#D4AF37]/20 animate-pulse-slow"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#10B981]/20 animate-float"></div>
                </div>

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="flex items-center mb-8 animate-slide-in-left">
                        <Link
                            to="/"
                            className="flex items-center text-[#F4F4F4]/80 hover:text-[#F4F4F4] transition-all duration-300 group"
                        >
                            <FaArrowLeft className="mr-2 transform group-hover:-translate-x-1 transition-transform duration-300" />
                            Back to Home
                        </Link>
                    </div>

                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                        <div className="animate-fade-in-up">
                            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 animate-pulse-gentle border border-[#D4AF37]/20">
                                <FaQuestionCircle className="mr-2 text-[#D4AF37]" />
                                <span className="font-semibold text-[#D4AF37]">Quick Answers</span>
                            </div>
                            <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 animate-text-focus text-[#F4F4F4]">
                                Frequently Asked Questions
                            </h1>
                            <p className="text-xl text-[#F4F4F4]/90 max-w-3xl leading-relaxed animate-text-slide">
                                Find answers to common questions about admissions, academics, facilities, and more at Ali Public School.
                            </p>
                        </div>

                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all duration-500 animate-scale-in">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mr-4 animate-rotate-slow">
                                    <FaQuestionCircle className="text-[#D4AF37] text-xl" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-[#F4F4F4]">Quick Stats</h3>
                                    <p className="text-[#D4AF37] font-semibold animate-pulse-soft">15+ Questions Answered</p>
                                </div>
                            </div>
                            <p className="text-[#F4F4F4]/80 text-sm">
                                Can't find your answer? Contact our support team for personalized assistance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
                {/* Quick Contact Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12 animate-fade-in-up">
                    {contactInfo.map((info, index) => (
                        <div
                            key={index}
                            className="bg-gradient-to-br from-white to-[#F4F4F4] rounded-xl p-6 border border-gray-200 hover:shadow-xl hover:border-[#D4AF37]/30 transition-all duration-500 hover:-translate-y-1 animate-slide-in-left"
                            style={{ animationDelay: `${index * 150}ms` }}
                        >
                            <div className="flex items-center mb-4">
                                <div className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mr-4">
                                    {info.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-[#0A192F]">{info.title}</h3>
                                    <p className="text-[#0A192F]/60 text-sm">{info.description}</p>
                                </div>
                            </div>
                            <p className="text-[#0A192F] font-semibold text-lg">{info.detail}</p>
                        </div>
                    ))}
                </div>

                {/* Category Filter */}
                <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <h2 className="font-heading text-2xl font-bold text-[#0A192F] mb-6">
                        Browse by Category
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {categories.map((category, index) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-5 py-3 rounded-full font-medium transition-all duration-300 animate-fade-in-up ${selectedCategory === category
                                        ? 'bg-[#0A192F] text-white shadow-lg scale-105 border border-[#D4AF37]/30'
                                        : 'bg-white text-[#0A192F] hover:bg-[#0A192F]/5 hover:border-[#D4AF37]/20 border border-gray-200'
                                    }`}
                                style={{ animationDelay: `${index * 50}ms` }}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* FAQ Accordions */}
                <div className="space-y-6">
                    {filteredFaqs.map((faq, index) => (
                        <div
                            key={faq.id}
                            className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-500 animate-fade-in-up group"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <button
                                onClick={() => toggleAccordion(faq.id)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors duration-300">
                                        {faq.icon}
                                    </div>
                                    <div>
                                        <div className="inline-flex items-center px-3 py-1 bg-[#0A192F]/5 rounded-full mb-2">
                                            <span className="text-xs font-medium text-[#0A192F]/70">{faq.category}</span>
                                        </div>
                                        <h3 className="font-heading text-xl font-bold text-[#0A192F] group-hover:text-[#0A192F]/90 transition-colors duration-300">
                                            {faq.question}
                                        </h3>
                                    </div>
                                </div>
                                <div className="ml-4 flex-shrink-0">
                                    {openAccordion === faq.id ? (
                                        <FaChevronUp className="text-[#D4AF37] text-xl transform transition-transform duration-300" />
                                    ) : (
                                        <FaChevronDown className="text-[#0A192F]/60 text-xl transform transition-transform duration-300 group-hover:text-[#D4AF37] group-hover:translate-y-1" />
                                    )}
                                </div>
                            </button>

                            {/* Accordion Content */}
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openAccordion === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="px-6 pb-6">
                                    <div className="border-t border-gray-200 pt-6">
                                        <p className="text-[#0A192F]/80 leading-relaxed">
                                            {faq.answer}
                                        </p>

                                        {/* Additional Resources */}
                                        <div className="mt-6 p-4 bg-gradient-to-r from-[#0A192F]/5 to-transparent rounded-lg border-l-4 border-[#D4AF37]">
                                            <p className="text-[#0A192F] font-medium mb-2">
                                                Need more information?
                                            </p>
                                            <div className="flex flex-wrap gap-3">
                                                <Link
                                                    to="/contact"
                                                    className="inline-flex items-center px-4 py-2 bg-[#0A192F] text-white text-sm rounded-lg hover:bg-[#0c2041] transition-colors duration-300"
                                                >
                                                    <FaPhoneAlt className="mr-2 text-xs" />
                                                    Contact Support
                                                </Link>
                                                <Link
                                                    to="/admissions"
                                                    className="inline-flex items-center px-4 py-2 bg-[#D4AF37] text-[#0A192F] text-sm font-medium rounded-lg hover:bg-[#b8941a] transition-colors duration-300"
                                                >
                                                    <FaUserCheck className="mr-2 text-xs" />
                                                    Learn About Admissions
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="mt-16 bg-gradient-to-r from-[#0A192F] to-[#0c2041] rounded-2xl p-8 animate-scale-in">
                    <h2 className="font-heading text-3xl font-bold text-[#F4F4F4] mb-8 text-center">
                        Quick Facts About Ali Public School
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { label: "Years of Excellence", value: "25+" },
                            { label: "Student Strength", value: "2000+" },
                            { label: "Faculty Members", value: "150+" },
                            { label: "Success Rate", value: "98%" }
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/15 transition-all duration-300 animate-slide-in-left"
                                style={{ animationDelay: `${index * 150}ms` }}
                            >
                                <div className="text-4xl font-bold text-[#D4AF37] mb-2">{stat.value}</div>
                                <div className="text-[#F4F4F4]">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact CTA */}
                <div className="mt-12 bg-gradient-to-br from-white to-[#F4F4F4] rounded-2xl p-8 border border-gray-200 shadow-lg animate-fade-in-up">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div>
                            <h2 className="font-heading text-3xl font-bold text-[#0A192F] mb-4">
                                Still Have Questions?
                            </h2>
                            <p className="text-[#0A192F]/70 text-lg max-w-2xl">
                                Our dedicated support team is ready to help you with any questions about admissions, academics, or school life.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center px-8 py-4 bg-[#0A192F] text-white font-bold rounded-lg hover:bg-[#0c2041] hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl group"
                            >
                                <FaPhoneAlt className="mr-3 group-hover:scale-110 transition-transform" />
                                Contact Us Now
                            </Link>
                            <a
                                href="tel:+923001234567"
                                className="inline-flex items-center justify-center px-8 py-4 bg-[#D4AF37] text-[#0A192F] font-bold rounded-lg hover:bg-[#b8941a] hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl group"
                            >
                                <FiPhone className="mr-3 group-hover:scale-110 transition-transform" />
                                Call Directly
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="mt-8 pt-8 border-t border-gray-200">
                        <h3 className="font-bold text-[#0A192F] mb-4">Quick Links</h3>
                        <div className="grid md:grid-cols-3 gap-4">
                            {[
                                { label: "Admissions Process", link: "/admissions" },
                                { label: "Academic Calendar", link: "/academics" },
                                { label: "School Policies", link: "/policies" }
                            ].map((link, index) => (
                                <Link
                                    key={index}
                                    to={link.link}
                                    className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:border-[#D4AF37] hover:shadow-md transition-all duration-300 group"
                                >
                                    <span className="text-[#0A192F] font-medium group-hover:text-[#0A192F]/90">
                                        {link.label}
                                    </span>
                                    <FaChevronDown className="text-[#0A192F]/40 transform rotate-270 group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all duration-300" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Custom CSS for animations */}
            <style>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes pulse-gentle {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        @keyframes pulse-soft {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.3);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(212, 175, 55, 0);
          }
        }
        
        @keyframes rotate-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes text-focus {
          from {
            letter-spacing: -0.5px;
            opacity: 0.7;
          }
          to {
            letter-spacing: normal;
            opacity: 1;
          }
        }
        
        @keyframes text-slide {
          from {
            transform: translateX(-10px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-slide-in-left {
          animation: slide-in-left 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .animate-scale-in {
          animation: scale-in 0.5s ease-out forwards;
          opacity: 0;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-gentle {
          animation: pulse-gentle 2s ease-in-out infinite;
        }
        
        .animate-pulse-soft {
          animation: pulse-soft 2s infinite;
        }
        
        .animate-rotate-slow {
          animation: rotate-slow 30s linear infinite;
        }
        
        .animate-text-focus {
          animation: text-focus 0.8s ease-out forwards;
        }
        
        .animate-text-slide {
          animation: text-slide 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
        </div>
    );
};

export default FAQs;