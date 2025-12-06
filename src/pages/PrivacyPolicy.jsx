import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaLock, 
  FaEye, 
  FaUserCheck, 
  FaFileContract,
  FaCheckCircle,
  FaChevronRight,
  FaArrowLeft
} from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('overview');
  
  // Create refs for each section
  const overviewRef = useRef(null);
  const collectionRef = useRef(null);
  const usageRef = useRef(null);
  const protectionRef = useRef(null);
  const rightsRef = useRef(null);

  const sections = [
    { id: 'overview', title: 'Overview', icon: FaShieldAlt, ref: overviewRef },
    { id: 'collection', title: 'Data Collection', icon: FaEye, ref: collectionRef },
    { id: 'usage', title: 'Data Usage', icon: FaUserCheck, ref: usageRef },
    { id: 'protection', title: 'Data Protection', icon: FaLock, ref: protectionRef },
    { id: 'rights', title: 'Your Rights', icon: FaFileContract, ref: rightsRef },
  ];

  const privacyPoints = [
    {
      title: "Information We Collect",
      points: [
        "Student enrollment information (name, age, grade)",
        "Parent/guardian contact details",
        "Academic records and performance data",
        "Medical information for health & safety",
        "Photographs for school records and publications",
        "Attendance and behavioral records"
      ]
    },
    {
      title: "How We Use Information",
      points: [
        "Academic progress tracking and reporting",
        "Communication with parents/guardians",
        "School administration and management",
        "Health and safety compliance",
        "Event participation and school activities",
        "Educational research and improvement"
      ]
    },
    {
      title: "Information Sharing",
      points: [
        "Only with authorized school personnel",
        "Educational authorities as required by law",
        "Medical professionals in emergencies",
        "Third-party service providers with confidentiality agreements",
        "Never sold to external marketing companies"
      ]
    },
    {
      title: "Data Security Measures",
      points: [
        "Encrypted data storage and transmission",
        "Regular security audits and updates",
        "Limited access to authorized personnel only",
        "Secure password policies and authentication",
        "Regular staff training on data protection"
      ]
    }
  ];

  const policyUpdates = [
    { date: "March 15, 2024", change: "Enhanced data encryption protocols" },
    { date: "January 10, 2024", change: "Updated consent forms for photography" },
    { date: "November 5, 2023", change: "Added parental access portal features" },
    { date: "August 20, 2023", change: "Compliance with new educational regulations" }
  ];

  // Handle sidebar click - scroll to section
  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    
    // Get the ref for the section
    const sectionRef = sections.find(s => s.id === sectionId)?.ref;
    
    if (sectionRef?.current) {
      // Smooth scroll to section with offset for header
      const yOffset = -80; // Adjust this value based on your header height
      const y = sectionRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
      
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      });
    }
  };

  // Handle scroll to update active section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Add offset for better detection
      
      // Find which section is currently in view
      for (const section of sections) {
        if (section.ref.current) {
          const element = section.ref.current;
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F4F4] to-white">
      {/* Header Section with Gradient Animation */}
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
                <FaShieldAlt className="mr-2 text-[#D4AF37]" />
                <span className="font-semibold text-[#D4AF37]">Privacy & Security</span>
              </div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 animate-text-focus text-[#F4F4F4]">
                Privacy Policy
              </h1>
              <p className="text-xl text-[#F4F4F4]/90 max-w-3xl leading-relaxed animate-text-slide">
                Protecting your privacy and ensuring the security of personal information 
                is our highest priority at Ali Public School.
              </p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all duration-500 animate-scale-in">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mr-4 animate-rotate-slow">
                  <FaLock className="text-[#D4AF37] text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#F4F4F4]">Last Updated</h3>
                  <p className="text-[#D4AF37] font-semibold animate-pulse-soft">March 15, 2024</p>
                </div>
              </div>
              <p className="text-[#F4F4F4]/80 text-sm">
                This policy is reviewed and updated annually to ensure compliance 
                with the latest data protection regulations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="sticky top-24 bg-white rounded-xl shadow-2xl border border-gray-200 p-6 animate-slide-in-right">
              <h3 className="font-heading text-xl font-bold text-[#0A192F] mb-6 flex items-center">
                <FaShieldAlt className="mr-3 text-[#D4AF37]" />
                Policy Sections
              </h3>
              <nav className="space-y-2">
                {sections.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => handleSectionClick(section.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-lg transition-all duration-500 animate-fade-in-up ${
                      activeSection === section.id
                        ? 'bg-[#0A192F] text-white shadow-lg scale-[1.02] border border-[#D4AF37]/30'
                        : 'text-[#0A192F] hover:bg-[#0A192F]/5 hover:text-[#0A192F] hover:scale-[1.01] border border-transparent hover:border-[#D4AF37]/20'
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center">
                      <section.icon className={`mr-3 transition-all duration-300 ${
                        activeSection === section.id ? 'text-[#D4AF37] scale-110' : 'text-[#0A192F]/60'
                      }`} />
                      <span className="font-medium">{section.title}</span>
                    </div>
                    <FaChevronRight className={`transform transition-all duration-300 ${
                      activeSection === section.id ? 'rotate-90 text-[#D4AF37]' : 'text-[#0A192F]/40'
                    }`} />
                  </button>
                ))}
              </nav>
              
              <div className="mt-8 pt-6 border-t border-gray-200 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                <h4 className="font-bold text-[#0A192F] mb-4">Quick Contact</h4>
                <div className="space-y-3">
                  <a 
                    href="mailto:privacy@alipublicschool.edu.pk" 
                    className="flex items-center text-[#0A192F]/70 hover:text-[#0A192F] transition-all duration-300 group"
                  >
                    <FiMail className="mr-3 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                    <span className="group-hover:translate-x-1 transition-transform">privacy@alipublicschool.edu.pk</span>
                  </a>
                  <a 
                    href="tel:+923001234567" 
                    className="flex items-center text-[#0A192F]/70 hover:text-[#0A192F] transition-all duration-300 group"
                  >
                    <FiPhone className="mr-3 text-[#D4AF37] group-hover:scale-110 transition-transform" />
                    <span className="group-hover:translate-x-1 transition-transform">+92 300 123 4567</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:w-3/4 space-y-8">
            {/* Overview Section */}
            <div 
              ref={overviewRef}
              className={`bg-white rounded-2xl shadow-xl border border-gray-200 p-8 transition-all duration-700 animate-section-enter`}
            >
              <div className="flex items-center mb-8 animate-glow">
                <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mr-6 animate-pulse-subtle border border-[#D4AF37]/20">
                  <FaShieldAlt className="text-[#0A192F] text-2xl" />
                </div>
                <div>
                  <h2 className="font-heading text-3xl font-bold text-[#0A192F] mb-2 animate-text-focus">
                    Overview & Commitment
                  </h2>
                  <p className="text-[#0A192F]/70 animate-text-slide">
                    Our dedication to protecting your privacy
                  </p>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <p className="text-[#0A192F]/80 text-lg mb-6 leading-relaxed animate-fade-in-up">
                  At <span className="font-bold text-[#0A192F]">Ali Public School</span>, we are committed to protecting 
                  the privacy and security of all personal information collected from students, 
                  parents, guardians, staff, and visitors.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {privacyPoints.map((item, index) => (
                    <div 
                      key={index}
                      className="border border-gray-200 rounded-xl p-6 hover:shadow-xl hover:border-[#D4AF37]/40 transition-all duration-500 hover:-translate-y-1 animate-card-float bg-gradient-to-br from-white to-[#F4F4F4]"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <h3 className="font-bold text-xl text-[#0A192F] mb-4 flex items-center animate-text-focus">
                        <FaCheckCircle className="text-[#D4AF37] mr-3 animate-spin-slow" />
                        {item.title}
                      </h3>
                      <ul className="space-y-3">
                        {item.points.map((point, idx) => (
                          <li 
                            key={idx} 
                            className="flex items-start animate-fade-in-up"
                            style={{ animationDelay: `${idx * 50}ms` }}
                          >
                            <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                            <span className="text-[#0A192F]/80">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Data Collection Section */}
            <div 
              ref={collectionRef}
              className={`bg-white rounded-2xl shadow-xl border border-gray-200 p-8 transition-all duration-700 animate-section-enter`}
            >
              <h2 className="font-heading text-3xl font-bold text-[#0A192F] mb-6 flex items-center animate-text-focus">
                <FaEye className="text-[#D4AF37] mr-4 animate-pulse" />
                Data Collection Principles
              </h2>
              
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-[#0A192F]/5 to-transparent border-l-4 border-[#0A192F] p-6 rounded-r-lg hover:border-[#0A192F] transition-all duration-500 animate-slide-in-left hover:shadow-md">
                  <h3 className="font-bold text-xl text-[#0A192F] mb-3">Lawful & Transparent Collection</h3>
                  <p className="text-[#0A192F]/80">
                    We only collect personal information that is necessary for educational purposes, 
                    with clear explanations about why it's needed and how it will be used.
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-[#D4AF37]/5 to-transparent border-l-4 border-[#D4AF37] p-6 rounded-r-lg hover:border-[#D4AF37] transition-all duration-500 animate-slide-in-left hover:shadow-md" style={{ animationDelay: '100ms' }}>
                  <h3 className="font-bold text-xl text-[#0A192F] mb-3">Parental Consent</h3>
                  <p className="text-[#0A192F]/80">
                    For students under 18, explicit parental consent is obtained before collecting 
                    any personal data, with options to opt-out of non-essential data collection.
                  </p>
                </div>
                
                <div className="bg-gradient-to-r from-[#10B981]/5 to-transparent border-l-4 border-[#10B981] p-6 rounded-r-lg hover:border-[#10B981] transition-all duration-500 animate-slide-in-left hover:shadow-md" style={{ animationDelay: '200ms' }}>
                  <h3 className="font-bold text-xl text-[#0A192F] mb-3">Minimal Data Collection</h3>
                  <p className="text-[#0A192F]/80">
                    We follow the principle of data minimization - collecting only what is 
                    absolutely necessary for providing quality education and ensuring student safety.
                  </p>
                </div>
              </div>
            </div>

            {/* Data Usage Section */}
            <div 
              ref={usageRef}
              className={`bg-white rounded-2xl shadow-xl border border-gray-200 p-8 transition-all duration-700 animate-section-enter`}
            >
              <h2 className="font-heading text-3xl font-bold text-[#0A192F] mb-6 flex items-center animate-text-focus">
                <FaUserCheck className="text-[#D4AF37] mr-4 animate-bounce-slow" />
                Data Usage & Sharing
              </h2>
              
              <div className="overflow-x-auto animate-fade-in-up">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#0A192F] to-[#0c2041] text-white">
                      <th className="p-4 text-left rounded-tl-lg">Purpose</th>
                      <th className="p-4 text-left">Data Type</th>
                      <th className="p-4 text-left rounded-tr-lg">Retention Period</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200 hover:bg-[#0A192F]/5 transition-all duration-300 animate-row-enter" style={{ animationDelay: '100ms' }}>
                      <td className="p-4 font-medium text-[#0A192F]">Academic Records</td>
                      <td className="p-4 text-[#0A192F]/80">Grades, assessments, reports</td>
                      <td className="p-4">
                        <span className="px-3 py-1 bg-[#0A192F]/10 text-[#0A192F] rounded-full text-sm animate-pulse-soft border border-[#0A192F]/20">
                          5 years post-graduation
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-[#10B981]/5 transition-all duration-300 animate-row-enter" style={{ animationDelay: '200ms' }}>
                      <td className="p-4 font-medium text-[#0A192F]">Health Information</td>
                      <td className="p-4 text-[#0A192F]/80">Medical records, allergies</td>
                      <td className="p-4">
                        <span className="px-3 py-1 bg-[#10B981]/10 text-[#0A192F] rounded-full text-sm animate-pulse-soft border border-[#10B981]/20">
                          Current enrollment + 1 year
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 hover:bg-[#D4AF37]/5 transition-all duration-300 animate-row-enter" style={{ animationDelay: '300ms' }}>
                      <td className="p-4 font-medium text-[#0A192F]">Contact Information</td>
                      <td className="p-4 text-[#0A192F]/80">Phone, email, address</td>
                      <td className="p-4">
                        <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#0A192F] rounded-full text-sm animate-pulse-soft border border-[#D4AF37]/20">
                          Until withdrawal + 2 years
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-[#0A192F]/5 transition-all duration-300 animate-row-enter" style={{ animationDelay: '400ms' }}>
                      <td className="p-4 font-medium text-[#0A192F]">Photographs & Media</td>
                      <td className="p-4 text-[#0A192F]/80">Event photos, videos</td>
                      <td className="p-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-[#0A192F]/10 to-[#D4AF37]/10 text-[#0A192F] rounded-full text-sm animate-pulse-soft border border-[#D4AF37]/20">
                          With consent only
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Data Protection Section */}
            <div 
              ref={protectionRef}
              className={`bg-white rounded-2xl shadow-xl border border-gray-200 p-8 transition-all duration-700 animate-section-enter`}
            >
              <h2 className="font-heading text-3xl font-bold text-[#0A192F] mb-6 flex items-center animate-text-focus">
                <FaLock className="text-[#D4AF37] mr-4 animate-bounce-slow" />
                Data Protection Measures
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-[#0A192F]/5 to-transparent p-6 rounded-xl border border-gray-200 hover:border-[#D4AF37]/40 transition-all duration-500 hover:-translate-y-1">
                  <h3 className="font-bold text-xl text-[#0A192F] mb-4">Technical Security</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">End-to-end encryption for all sensitive data</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Regular security audits and vulnerability assessments</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Multi-factor authentication for system access</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-[#D4AF37]/5 to-transparent p-6 rounded-xl border border-gray-200 hover:border-[#D4AF37]/40 transition-all duration-500 hover:-translate-y-1">
                  <h3 className="font-bold text-xl text-[#0A192F] mb-4">Administrative Controls</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Strict access controls based on role requirements</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Regular staff training on data protection policies</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Incident response and breach notification procedures</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Your Rights Section */}
            <div 
              ref={rightsRef}
              className={`bg-white rounded-2xl shadow-xl border border-gray-200 p-8 transition-all duration-700 animate-section-enter`}
            >
              <h2 className="font-heading text-3xl font-bold text-[#0A192F] mb-6 flex items-center animate-text-focus">
                <FaFileContract className="text-[#D4AF37] mr-4 animate-bounce-slow" />
                Your Rights & Responsibilities
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-[#10B981]/5 to-transparent p-6 rounded-xl border border-gray-200 hover:border-[#10B981]/40 transition-all duration-500 hover:-translate-y-1">
                  <h3 className="font-bold text-xl text-[#0A192F] mb-4">Parental Rights</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Right to access your child's information</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Right to request correction of inaccurate data</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#10B981] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Right to withdraw consent for non-essential processing</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-[#D4AF37]/5 to-transparent p-6 rounded-xl border border-gray-200 hover:border-[#D4AF37]/40 transition-all duration-500 hover:-translate-y-1">
                  <h3 className="font-bold text-xl text-[#0A192F] mb-4">Your Responsibilities</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Keep contact information updated with the school</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Report any data inaccuracies promptly</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-2 mr-3 animate-pulse"></div>
                      <span className="text-[#0A192F]/80">Follow school policies regarding information sharing</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Policy Updates Section */}
            <div className="bg-gradient-to-r from-[#0A192F] via-[#0c2041] to-[#0A192F] rounded-2xl p-8 mb-8 animate-pulse-gentle">
              <h2 className="font-heading text-3xl font-bold text-[#F4F4F4] mb-6 animate-text-focus">
                Policy Updates & History
              </h2>
              
              <div className="space-y-4">
                {policyUpdates.map((update, index) => (
                  <div 
                    key={index}
                    className="bg-white/10 backdrop-blur-sm border border-[#D4AF37]/20 rounded-xl p-6 hover:bg-white/15 hover:border-[#D4AF37]/30 transition-all duration-500 animate-slide-in-left"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[#D4AF37] font-bold animate-text-focus">{update.date}</span>
                      <span className="px-3 py-1 bg-[#D4AF37]/20 text-[#D4AF37] text-sm rounded-full animate-pulse border border-[#D4AF37]/30">
                        Update
                      </span>
                    </div>
                    <p className="text-[#F4F4F4]">{update.change}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/20 animate-fade-in-up">
                <p className="text-[#F4F4F4]/90 text-lg">
                  We notify all stakeholders of significant policy changes through:
                </p>
                <div className="flex flex-wrap gap-4 mt-4">
                  {['Email notifications', 'Parent portal announcements', 'School newsletter', 'Website updates'].map((method, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center px-4 py-2 bg-white/10 rounded-full hover:bg-white/15 transition-all duration-300 animate-bounce-subtle border border-white/20"
                      style={{ animationDelay: `${idx * 100}ms` }}
                    >
                      <div className="w-2 h-2 bg-[#D4AF37] rounded-full mr-2 animate-pulse"></div>
                      <span className="text-[#F4F4F4]">{method}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 animate-scale-in">
              <h2 className="font-heading text-3xl font-bold text-[#0A192F] mb-6 animate-text-focus">
                Contact Our Privacy Team
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-[#0A192F]/5 to-transparent rounded-xl p-6 hover:shadow-lg transition-all duration-500 animate-slide-in-left border border-gray-200">
                  <h3 className="font-bold text-xl text-[#0A192F] mb-4 flex items-center">
                    <FiMail className="text-[#D4AF37] mr-3 animate-pulse" />
                    Email Queries
                  </h3>
                  <p className="text-[#0A192F]/80 mb-4">
                    For privacy-related questions or data access requests:
                  </p>
                  <a 
                    href="mailto:dpo@alipublicschool.edu.pk" 
                    className="inline-block bg-gradient-to-r from-[#0A192F] to-[#0c2041] text-white px-6 py-3 rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 shadow-lg border border-[#D4AF37]/20 animate-pulse-soft"
                  >
                    Contact Data Protection Officer
                  </a>
                </div>
                
                <div className="bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-xl p-6 hover:shadow-lg transition-all duration-500 animate-slide-in-left border border-gray-200" style={{ animationDelay: '100ms' }}>
                  <h3 className="font-bold text-xl text-[#0A192F] mb-4 flex items-center">
                    <FiPhone className="text-[#D4AF37] mr-3 animate-pulse" />
                    Phone Support
                  </h3>
                  <p className="text-[#0A192F]/80 mb-4">
                    Available during school hours (8 AM - 4 PM):
                  </p>
                  <a 
                    href="tel:+923001234567" 
                    className="inline-block bg-gradient-to-r from-[#D4AF37] to-[#b8941a] text-[#0A192F] px-6 py-3 rounded-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 font-bold shadow-lg border border-[#D4AF37]/30 animate-pulse-soft"
                  >
                    Call: +92 300 123 4567
                  </a>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200 animate-fade-in-up">
                <p className="text-[#0A192F]/60 text-sm">
                  <strong className="text-[#0A192F]">Response Time:</strong> We aim to respond to all privacy-related inquiries within 48 hours during school days.
                </p>
              </div>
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
        
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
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
        
        @keyframes pulse-subtle {
          0%, 100% {
            opacity: 0.7;
          }
          50% {
            opacity: 1;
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
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        
        @keyframes bounce-subtle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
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
        
        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 5px rgba(212, 175, 55, 0.1);
          }
          50% {
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.2);
          }
        }
        
        @keyframes card-float {
          0%, 100% {
            transform: translateY(0) rotate(0);
          }
          50% {
            transform: translateY(-5px) rotate(0.5deg);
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
        
        @keyframes row-enter {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes section-enter {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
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
        
        .animate-slide-in-right {
          animation: slide-in-right 0.6s ease-out forwards;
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
        
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
        
        .animate-pulse-soft {
          animation: pulse-soft 2s infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        
        .animate-bounce-subtle {
          animation: bounce-subtle 2s ease-in-out infinite;
        }
        
        .animate-text-focus {
          animation: text-focus 0.8s ease-out forwards;
        }
        
        .animate-text-slide {
          animation: text-slide 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        .animate-card-float {
          animation: card-float 3s ease-in-out infinite;
        }
        
        .animate-rotate-slow {
          animation: rotate-slow 30s linear infinite;
        }
        
        .animate-row-enter {
          animation: row-enter 0.5s ease-out forwards;
          opacity: 0;
        }
        
        .animate-section-enter {
          animation: section-enter 0.7s ease-out forwards;
        }
        
        .prose h3 {
          color: #0A192F;
          font-weight: 600;
          margin-top: 1.5em;
          margin-bottom: 0.5em;
        }
        
        .prose p {
          margin-bottom: 1em;
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
};

export default PrivacyPolicy;