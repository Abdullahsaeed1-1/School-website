import React, { useState } from 'react';
import { CheckCircle, Clock, ChevronRight, ArrowRight, FileText } from 'lucide-react';

const HowToApply = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { step: 1, title: "Online Registration", desc: "Create account on portal", icon: "📱", duration: "5 mins" },
    { step: 2, title: "Fill Application", desc: "Complete details online", icon: "📝", duration: "15 mins" },
    { step: 3, title: "Upload Documents", desc: "Scan and upload files", icon: "📎", duration: "10 mins" },
    { step: 4, title: "Pay Fee", desc: "Secure online payment", icon: "💳", duration: "2 mins" },
    { step: 5, title: "Submit", desc: "Final review and submit", icon: "🚀", duration: "Instant" }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-primary/95">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-6 py-3 bg-secondary/20 text-secondary rounded-full mb-6 animate-pulse-slow">
            <CheckCircle className="w-5 h-5 mr-3" />
            <span className="font-semibold">Simple 5-Step Process</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl text-secondary mb-6 animate-fade-in-up">
            How to Apply
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
            Follow these simple steps. Rolling admissions mean you can apply anytime!
          </p>
        </div>

        {/* Steps Visualization */}
        <div className="relative mb-12">
          {/* Progress Line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-1 bg-gray-700">
            <div 
              className="h-full bg-gradient-to-r from-accent to-secondary transition-all duration-500"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {steps.map((step, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentStep(idx)}
                className={`cursor-pointer transition-all duration-500 ${idx === currentStep ? 'scale-105' : ''}`}
              >
                <div className="relative">
                  {/* Step Number */}
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-4 transition-all duration-500 ${
                    idx === currentStep 
                      ? 'bg-gradient-to-br from-secondary to-yellow-500 text-primary border-secondary scale-110' 
                      : 'bg-gray-800 text-gray-400 border-gray-700'
                  }`}>
                    <div className="text-2xl">{step.icon}</div>
                  </div>
                  
                  {/* Active Indicator */}
                  {idx === currentStep && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full animate-ping"></div>
                  )}
                </div>
                
                {/* Step Content */}
                <div className="text-center">
                  <div className="text-sm text-accent mb-1">Step {step.step}</div>
                  <h3 className={`font-semibold mb-2 ${idx === currentStep ? 'text-secondary' : 'text-gray-300'}`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-2">{step.desc}</p>
                  <div className="text-xs text-gray-500 flex items-center justify-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {step.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Step Details */}
        <div className="bg-primary/80 border border-secondary/20 rounded-2xl p-8 animate-scale-in">
          <div className="flex items-start mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-green-400 rounded-full flex items-center justify-center mr-4 animate-pulse-slow">
              <span className="text-white text-xl font-bold">{steps[currentStep].step}</span>
            </div>
            <div>
              <h3 className="font-heading text-2xl text-secondary mb-2">
                {steps[currentStep].title}
              </h3>
              <p className="text-gray-300">
                Complete this step to move forward in your application process. {steps[currentStep].desc}
              </p>
            </div>
          </div>

          {/* Step Instructions */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {[
              "Visit admissions.school.edu.pk",
              "Click 'Apply Now' button",
              "Fill personal information",
              "Select grade/program",
              "Review all details carefully",
              "Proceed to next step"
            ].map((instruction, idx) => (
              <div key={idx} className="flex items-center p-3 bg-primary/50 rounded-lg hover:bg-secondary/10 transition-colors animate-fade-in-up" style={{animationDelay: `${idx * 100}ms`}}>
                <ChevronRight className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                <span>{instruction}</span>
              </div>
            ))}
          </div>

          {/* Rolling Admissions Note */}
          <div className="bg-accent/10 border border-accent/30 rounded-xl p-6">
            <div className="flex items-start">
              <Clock className="w-6 h-6 text-accent mr-4 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-accent mb-2">Rolling Admissions - No Deadlines!</h4>
                <p className="text-gray-300">
                  We accept applications throughout the year. Apply now to secure your seat for the upcoming session.
                  Early applicants get priority for seat allocation and scholarship consideration.
                </p>
                <div className="flex items-center mt-4">
                  <ArrowRight className="w-5 h-5 text-secondary mr-2" />
                  <span className="text-secondary font-semibold">Applications processed within 7 working days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToApply;