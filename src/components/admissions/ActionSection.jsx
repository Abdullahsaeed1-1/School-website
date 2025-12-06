import React from 'react';
import { Download, ExternalLink, Mail, Phone, FileText, ArrowRight } from 'lucide-react';

const ActionSection = () => {
  const handleDownloadProspectus = () => {
    // Simulate download
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'School-Prospectus-2024.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show success message
    const button = document.querySelector('#downloadBtn');
    if (button) {
      const originalText = button.innerHTML;
      button.innerHTML = '<span class="animate-spin-slow">📥</span> Downloading...';
      button.disabled = true;

      setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
        alert('✅ Prospectus downloaded successfully!');
      }, 1500);
    }
  };

  const handleEnquiryClick = () => {
    window.open('mailto:admissions@school.edu.pk?subject=Admission%20Enquiry%202024', '_blank');
  };

  return (
    <section className="py-16 px-4 md:px-8 bg-light text-primary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6 animate-fade-in-up">
            Take the Next Step
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            Ready to begin your journey with us? Here's how you can proceed
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Prospectus Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100 animate-scale-in group hover:border-secondary transition-all duration-500">
            <div className="flex items-center mb-6">
              <div className="p-4 bg-secondary/10 rounded-full mr-4 group-hover:animate-ping-slow">
                <FileText className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <h3 className="font-heading text-2xl text-primary">School Prospectus</h3>
                <p className="text-gray-500">Complete information booklet</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                <span>Detailed fee structure</span>
              </div>
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                <span>Curriculum overview</span>
              </div>
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                <span>Facilities and infrastructure</span>
              </div>
              <div className="flex items-center text-gray-700">
                <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                <span>Academic calendar</span>
              </div>
            </div>

            <button
              id="downloadBtn"
              onClick={handleDownloadProspectus}
              className="w-full py-4 bg-gradient-to-r from-secondary to-yellow-500 text-primary font-bold rounded-lg hover:from-yellow-500 hover:to-secondary transition-all duration-300 flex items-center justify-center group hover:scale-[1.02]"
            >
              <Download className="w-5 h-5 mr-3 group-hover:animate-bounce" />
              <span>Download Prospectus PDF</span>
            </button>

            <div className="mt-4 text-center text-sm text-gray-500">
              <span className="flex items-center justify-center">
                <FileText className="w-4 h-4 mr-2" />
                24-page detailed document
              </span>
            </div>
          </div>

          {/* Enquiry Card */}
          <div className="bg-gradient-to-br from-primary to-gray-800 rounded-2xl p-8 text-white animate-scale-in animation-delay-200 group">
            <div className="flex items-center mb-6">
              <div className="p-4 bg-secondary/20 rounded-full mr-4 group-hover:rotate-12 transition-transform">
                <Mail className="w-8 h-8 text-secondary" />
              </div>
              <div>
                <h3 className="font-heading text-2xl text-secondary">Admission Enquiry</h3>
                <p className="text-gray-300">Get in touch with us</p>
              </div>
            </div>

            <div className="space-y-6 mb-8">
              <div className="flex items-center p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors group">
                <Mail className="w-5 h-5 text-accent mr-4 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-sm text-gray-400">Email Address</div>
                  <div className="font-semibold">admissions@school.edu.pk</div>
                </div>
              </div>

              <div className="flex items-center p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors group">
                <Phone className="w-5 h-5 text-accent mr-4 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-sm text-gray-400">Helpline</div>
                  <div className="font-semibold">+92-51-123-4567</div>
                </div>
              </div>

              <div className="flex items-center p-4 bg-white/10 rounded-lg hover:bg-white/20 transition-colors group">
                <ArrowRight className="w-5 h-5 text-accent mr-4 group-hover:translate-x-2 transition-transform" />
                <div>
                  <div className="text-sm text-gray-400">Visit Campus</div>
                  <div className="font-semibold">Sector H-8/4, Islamabad</div>
                </div>
              </div>
            </div>

            <button
              onClick={handleEnquiryClick}
              className="w-full py-4 bg-secondary text-primary font-bold rounded-lg hover:bg-secondary/90 transition-all duration-300 flex items-center justify-center group hover:scale-[1.02]"
            >
              <span>Send Enquiry Email</span>
              <ExternalLink className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="mt-4 text-center text-sm text-gray-400">
              Response within 24 hours
            </div>
          </div>
        </div>


      </div>
    </section>
  );
};

export default ActionSection;