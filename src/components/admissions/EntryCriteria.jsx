import React from 'react';
import { FileText, CheckCircle, ShieldCheck, Target, BookOpen, GraduationCap } from 'lucide-react';

const EntryCriteria = () => {
  const entryCriteria = [
    { 
      title: "Academic Requirements", 
      icon: <BookOpen className="w-5 h-5" />,
      items: [
        "Minimum 70% marks in previous class",
        "Passing certificate from recognized institution",
        "No failing grade in any subject",
        "Good conduct certificate"
      ]
    },
    { 
      title: "Age Criteria", 
      icon: <Target className="w-5 h-5" />,
      items: [
        "Pre-Nursery: 3+ years by March 31",
        "Kindergarten: 4+ years by March 31",
        "Grade 1: 5+ years by March 31",
        "Age relaxation for special cases"
      ]
    },
    { 
      title: "Documents Required", 
      icon: <FileText className="w-5 h-5" />,
      items: [
        "Birth Certificate (attested)",
        "Previous school transcript",
        "CNIC/B-Form of student",
        "Parent's CNIC copy",
        "6 passport-size photos",
        "Vaccination certificate"
      ]
    }
  ];

  const additionalInfo = [
    "Interview may be required for certain grades",
    "Special consideration for siblings of current students",
    "Scholarship test for merit-based admissions",
    "Transportation facilities available"
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-light text-primary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-6 py-3 bg-secondary/20 text-secondary rounded-full mb-6">
            <ShieldCheck className="w-5 h-5 mr-3" />
            <span className="font-semibold">Admission Requirements</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6 animate-fade-in-up">
            Entry Criteria & Documents
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
            Complete checklist for a successful application
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {entryCriteria.map((criteria, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-scale-in"
              style={{animationDelay: `${idx * 200}ms`}}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 bg-secondary/10 rounded-lg mr-4">
                  <div className="text-secondary">{criteria.icon}</div>
                </div>
                <h3 className="font-heading text-xl text-primary">{criteria.title}</h3>
              </div>
              
              <ul className="space-y-4">
                {criteria.items.map((item, itemIdx) => (
                  <li 
                    key={itemIdx}
                    className="flex items-start animate-fade-in-up"
                    style={{animationDelay: `${itemIdx * 100 + idx * 50}ms`}}
                  >
                    <CheckCircle className="w-5 h-5 text-accent mr-3 flex-shrink-0 mt-0.5 group-hover:animate-checkmark" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="bg-gradient-to-r from-primary to-gray-800 rounded-2xl p-8 text-white animate-fade-in-up">
          <div className="flex items-center mb-6">
            <GraduationCap className="w-8 h-8 text-secondary mr-4" />
            <h3 className="font-heading text-2xl text-secondary">Additional Information</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {additionalInfo.map((info, idx) => (
              <div 
                key={idx}
                className="flex items-center p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors animate-fade-in-up"
                style={{animationDelay: `${idx * 150}ms`}}
              >
                <div className="w-2 h-2 bg-accent rounded-full mr-4 animate-pulse"></div>
                <span>{info}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-6 border-t border-secondary/30">
            <div className="flex items-center text-gray-300">
              <Target className="w-5 h-5 text-accent mr-3" />
              <p className="text-sm">
                <strong>Note:</strong> All documents must be submitted in original for verification. 
                Application fee is non-refundable. Admission granted subject to seat availability.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EntryCriteria;