
'use client';

import { useState, useEffect } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    project_type: '',
    timeline: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [isHydrated, setIsHydrated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    
    // Small delay to ensure DOM is ready, then check if already visible
    const timer = setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        const isAlreadyVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isAlreadyVisible) {
          setIsVisible(true);
        } else {
          // Set up intersection observer for when it comes into view
          const observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect(); // Clean up once triggered
              }
            },
            { threshold: 0.1 }
          );
          observer.observe(contactSection);
          
          // Clean up observer on unmount
          return () => observer.disconnect();
        }
      }
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/parallel-contact', {
        method: 'POST',
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('Thank you for your inquiry. We will respond within 24 hours.');
        setFormData({
          name: '',
          company: '',
          email: '',
          phone: '',
          project_type: '',
          timeline: '',
          budget: '',
          message: ''
        });
      } else {
        setSubmitStatus('There was an error submitting your form. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('There was an error submitting your form. Please try again.');
    }
    
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#D1DBEA]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-16">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-5">
            <div className="text-left">
              <h2 className={`text-4xl lg:text-5xl font-light text-gray-900 mb-4 leading-tight transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '200ms' }}>
                Start in Parallel
              </h2>
              <p className={`text-xl text-gray-600 mb-8 font-light transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '400ms' }}>
                Ready to align design intent with delivery reality? Let's discuss your project.
              </p>
            </div>
            <div className={`mb-8 md:mb-12 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '600ms' }}>
              <p className="text-base text-gray-600 leading-relaxed mb-4">
                From concept to completion across New Zealand and Australia.

Whether you're an architect seeking a construction partner who understands design nuance, or an ambitious client looking for certainty in delivery.
              </p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-7">
            <form 
              onSubmit={handleSubmit} 
              data-readdy-form 
              id="parallel-contact" 
              className={`bg-white p-6 md:p-8 space-y-6 md:space-y-8 rounded-2xl md:rounded-[2.5rem] shadow-lg ${
                isHydrated ? 'transition-all duration-1000 ease-out hover:scale-[1.01] cursor-pointer' : ''
              }`}
              suppressHydrationWarning={true}
            >
              {/* Form content */}
              <div>
                {/* Name & Company */}
                <div className="grid md:grid-cols-2 gap-3 md:gap-5">
                  <div>
                    <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid md:grid-cols-2 gap-3 md:gap-5 mt-5 md:mt-7">
                  <div>
                    <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300"
                    />
                    </div>
                </div>

                {/* Project Type */}
                <div className="mt-5 md:mt-7">
                  <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                    Project Type *
                  </label>
                  <select
                    name="project_type"
                    value={formData.project_type}
                    onChange={handleChange}
                    required
                    className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300 cursor-pointer pr-8"
                  >
                    <option value="">Select project type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="heritage">Heritage</option>
                    <option value="mixed-use">Mixed Use</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Timeline & Budget */}
                <div className="grid md:grid-cols-2 gap-3 md:gap-5 mt-5 md:mt-7">
                  <div>
                    <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                      Timeline
                    </label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300 cursor-pointer pr-8"
                    >
                      <option value="">Select timeline</option>
                      <option value="immediate">Immediate start</option>
                      <option value="3-months">Within 3 months</option>
                      <option value="6-months">Within 6 months</option>
                      <option value="12-months">Within 12 months</option>
                      <option value="planning">Planning phase</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300 cursor-pointer pr-8"
                    >
                      <option value="">Select budget range</option>
                      <option value="500k-1m">$500K - $1M</option>
                      <option value="1m-2m">$1M - $2M</option>
                      <option value="2m-5m">$2M - $5M</option>
                      <option value="5m-plus">$5M+</option>
                      <option value="discuss">Prefer to discuss</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="mt-5 md:mt-7">
                  <label className="block text-base font-light text-gray-900 mb-3 md:mb-4 leading-tight px-1">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={500}
                    rows={4}
                    className="w-full px-4 md:px-5 py-2.5 md:py-3.5 bg-gray-50 border border-gray-200 rounded-xl md:rounded-2xl text-sm text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 focus:bg-white transition-all duration-300 resize-none"
                    placeholder="Tell us about your project, design requirements, and any specific challenges..."
                  ></textarea>
                  <div className="text-right text-xs text-gray-500 mt-2">
                    {formData.message.length}/500 characters
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-5 md:mt-7">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex items-center px-8 md:px-10 py-4 md:py-5 bg-[#444637] text-white font-medium transition-all duration-300 hover:bg-[#444637]/90 cursor-pointer whitespace-nowrap rounded-full shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto justify-center md:justify-start"
                  >
                    <span className="relative z-10 tracking-wider text-sm md:text-base font-light">
                      {isSubmitting ? 'Sending...' : 'Start in Parallel'}
                    </span>
                    <div className="relative z-10 ml-2 md:ml-3 w-4 md:w-5 h-4 md:h-5 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300 ease-out">
                      <i className="ri-arrow-right-line text-sm md:text-base"></i>
                    </div>
                  </button>
                </div>

                {/* Status Message */}
                {submitStatus && (
                  <div className={`mt-4 md:mt-6 p-4 md:p-5 text-sm rounded-xl md:rounded-2xl border ${submitStatus.includes('error') ? 'bg-red-50 border-red-200 text-red-800' : 'bg-green-50 border-green-200 text-green-800'}`}>
                    {submitStatus}
                  </div>
                )}
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
