import React from 'react';
import { Calendar, Clock, AlertCircle, CheckCircle, CalendarDays } from 'lucide-react';

const KeyDates = () => {
  const keyDates = [
    { 
      event: "Admissions Open", 
      date: "January 15, 2024", 
      status: "active", 
      icon: "🎯",
      description: "Online portal opens for new applications"
    },
    { 
      event: "Early Bird Deadline", 
      date: "March 31, 2024", 
      status: "upcoming", 
      icon: "⏰",
      description: "15% discount on admission fee"
    },
    { 
      event: "Regular Deadline", 
      date: "June 30, 2024", 
      status: "upcoming", 
      icon: "📅",
      description: "Last date for regular applications"
    },
    { 
      event: "Assessment Tests", 
      date: "July 15-20, 2024", 
      status: "upcoming", 
      icon: "📝",
      description: "For grades 6 and above"
    },
    { 
      event: "Interviews", 
      date: "July 25-30, 2024", 
      status: "upcoming", 
      icon: "🎤",
      description: "For selected candidates"
    },
    { 
      event: "Results Announcement", 
      date: "August 5, 2024", 
      status: "upcoming", 
      icon: "📢",
      description: "Check portal for results"
    },
    { 
      event: "Fee Submission", 
      date: "August 10-15, 2024", 
      status: "upcoming", 
      icon: "💰",
      description: "Secure your seat"
    },
    { 
      event: "Orientation Day", 
      date: "August 25, 2024", 
      status: "upcoming", 
      icon: "🎓",
      description: "Welcome new students"
    }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-primary/95">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-6 py-3 bg-accent/20 text-accent rounded-full mb-6">
            <CalendarDays className="w-5 h-5 mr-3" />
            <span className="font-semibold">Academic Calendar 2024-25</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl text-secondary mb-6 animate-fade-in-up">
            Key Dates (Tentative)
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
            Important timelines for the upcoming academic session
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-700">
            <div className="absolute top-0 left-0 w-full h-1/4 bg-gradient-to-b from-accent to-transparent"></div>
          </div>

          {/* Timeline Items */}
          <div className="space-y-12">
            {keyDates.map((date, idx) => (
              <div 
                key={idx}
                className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} animate-fade-in-up`}
                style={{animationDelay: `${idx * 100}ms`}}
              >
                {/* Date Card */}
                <div className={`w-full md:w-5/12 ${idx % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className={`bg-primary/80 border rounded-xl p-6 shadow-lg transition-all duration-500 hover:scale-105 ${
                    date.status === 'active' 
                      ? 'border-secondary bg-secondary/10 animate-pulse-slow' 
                      : 'border-gray-700'
                  }`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <div className="text-2xl mr-3">{date.icon}</div>
                        <h3 className={`font-semibold ${date.status === 'active' ? 'text-secondary' : 'text-gray-300'}`}>
                          {date.event}
                        </h3>
                      </div>
                      {date.status === 'active' && (
                        <div className="px-3 py-1 bg-accent text-primary text-xs rounded-full animate-pulse">
                          Active
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center text-gray-400 mb-3">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{date.date}</span>
                    </div>
                    
                    <p className="text-sm text-gray-400">{date.description}</p>
                    
                    {date.status === 'active' && (
                      <div className="mt-4 flex items-center text-accent text-sm">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        <span>Apply now to avail benefits</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div className={`w-6 h-6 rounded-full border-4 ${
                    date.status === 'active' 
                      ? 'bg-accent border-secondary animate-ping' 
                      : 'bg-gray-700 border-gray-600'
                  }`}></div>
                </div>

                {/* Empty Space for Alignment */}
                <div className="w-full md:w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notice */}
        <div className="mt-16 bg-gradient-to-r from-accent/10 to-secondary/10 border border-accent/30 rounded-2xl p-8 animate-scale-in">
          <div className="flex items-start">
            <AlertCircle className="w-8 h-8 text-accent mr-4 flex-shrink-0 animate-pulse" />
            <div>
              <h3 className="font-heading text-xl text-secondary mb-4">Important Notice</h3>
              <div className="grid md:grid-cols-2 gap-6 text-gray-300">
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                    <span>Dates are tentative and subject to change</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                    <span>Check official website for updates</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                    <span>Late applications may be considered</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-accent mr-3 flex-shrink-0" />
                    <span>Contact admissions office for queries</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-accent/20">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-secondary mr-3" />
                  <span className="text-secondary font-semibold">Office Hours: 8:00 AM - 3:00 PM (Monday to Friday)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyDates;