import React from 'react';
import { BookOpen, Users, Award, Globe, Target, BarChart3 } from 'lucide-react';

const Stats = () => {
  const stats = [
    { icon: <BookOpen className="w-8 h-8" />, value: "25+", label: "Years Excellence", color: "text-blue-500", delay: "100ms" },
    { icon: <Users className="w-8 h-8" />, value: "3,000+", label: "Students", color: "text-green-500", delay: "200ms" },
    { icon: <Award className="w-8 h-8" />, value: "98%", label: "Pass Rate", color: "text-yellow-500", delay: "300ms" },
    { icon: <Globe className="w-8 h-8" />, value: "50+", label: "National Awards", color: "text-purple-500", delay: "400ms" },
    { icon: <Target className="w-8 h-8" />, value: "100%", label: "University Placement", color: "text-red-500", delay: "500ms" },
    { icon: <BarChart3 className="w-8 h-8" />, value: "1:15", label: "Teacher Ratio", color: "text-pink-500", delay: "600ms" }
  ];

  return (
    <section className="py-16 px-4 md:px-8 bg-light text-primary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-4 animate-fade-in-up">
            Why Choose Our School?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            Outstanding achievements and proven track record in holistic education
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
              style={{animationDelay: stat.delay}}
            >
              <div className={`flex justify-center mb-4 ${stat.color}`}>
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-center mb-2 animate-count-up">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 text-center">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;