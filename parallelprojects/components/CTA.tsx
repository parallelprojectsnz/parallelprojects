
'use client';

import { useEffect, useState } from 'react';

export default function CTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.querySelector('#cta-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="cta-section" className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        <div className="text-center">
          <p 
            className={`text-lg text-gray-600 mb-6 transition-all duration-1000 ease-out ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ 
              transitionDelay: isVisible ? '300ms' : '0ms',
              animation: isVisible ? 'bounceIn 1.2s ease-out 300ms both' : 'none'
            }}
          >
            Ready to start your project with clarity and confidence?
          </p>
          <a 
            href="#contact" 
            className={`group relative inline-flex items-center px-8 py-4 bg-[#444637]/90 backdrop-blur-xl text-white font-medium overflow-hidden transition-all duration-1000 ease-out hover:bg-[#444637] hover:scale-[1.02] cursor-pointer whitespace-nowrap border border-[#444637]/50 rounded-full shadow-2xl hover:shadow-[#444637]/30 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}
            style={{ 
              transitionDelay: isVisible ? '600ms' : '0ms',
              animation: isVisible ? 'bounceIn 1.4s ease-out 600ms both' : 'none'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1500 ease-out skew-x-12"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-0 bg-[#444637]/20 rounded-full group-hover:bg-[#444637]/40 transition-all duration-500 backdrop-blur-sm"></div>
            <span className="relative z-10 tracking-wider text-base font-light">Start in Parallel</span>
            <div className="relative z-10 ml-3 w-5 h-5 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-500 ease-out">
              <i className="ri-arrow-right-line text-base"></i>
            </div>
            <div className="absolute inset-0 rounded-full border border-[#444637]/40 group-hover:border-[#444637]/60 transition-colors duration-500"></div>
          </a>
        </div>
      </div>
    </section>
  );
}