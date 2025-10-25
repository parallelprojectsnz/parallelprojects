
'use client';

import { useState, useEffect } from 'react';
import Navigation from './Navigation';

export default function Hero() {
  const [logoVisible, setLogoVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    // Use intersection observer for consistent animation with other sections
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Logo appears first
            setTimeout(() => {
              setLogoVisible(true);
            }, 300);
            
            // Content follows
            setTimeout(() => {
              setContentVisible(true);
            }, 600);
          }
        });
      },
      { threshold: 0.1 }
    );

    const heroSection = document.querySelector('#hero-section');
    if (heroSection) {
      observer.observe(heroSection);
    }

    return () => {
      if (heroSection) {
        observer.unobserve(heroSection);
      }
    };
  }, []);

  return (
    <section id="hero-section" className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://static.readdy.ai/image/61b1157097557c314cd7fb993fe63ff1/25bdb893e37a11235fa1d95f6895df02.jpeg')`
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Navigation */}
      <Navigation />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 flex-1 flex flex-col justify-start pt-16 md:pt-20">
          {/* Logo */}
          <div className="mb-8 md:mb-12 pt-8 md:pt-16">
            <div>
              <img 
                src="https://static.readdy.ai/image/61b1157097557c314cd7fb993fe63ff1/45e2ac33b6f57ae46b752b8a28272d99.png" 
                alt="Parallel" 
                className={`h-16 md:h-20 lg:h-24 w-auto filter brightness-0 invert transition-all duration-1000 ease-out ${
                  logoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start w-full">
            <div className={`transition-all duration-1000 ease-out ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <h1 className="text-3xl md:text-4xl lg:text-6xl font-light text-white leading-tight mb-4 md:mb-6">
                Aligned to Deliver
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-6 md:mb-8 max-w-lg font-light">
                Design-focused, delivery-led construction for architects and ambitious clients across New Zealand & Australia.
              </p>
              <a 
                href="#contact" 
                className="group relative inline-flex items-center px-6 md:px-8 py-3 md:py-4 backdrop-blur-xl text-white font-medium overflow-hidden transition-all duration-300 hover:scale-[1.02] cursor-pointer whitespace-nowrap rounded-full"
              >
                <div className="absolute inset-0 bg-white/10 rounded-full backdrop-blur-xl border border-white/20"></div>
                <div className="absolute inset-0 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 tracking-wider text-sm md:text-base">Start in Parallel</span>
                <div className="relative z-10 ml-2 md:ml-3 w-4 md:w-5 h-4 md:h-5 flex items-center justify-center group-hover:translate-x-1 transition-transform duration-300 ease-out">
                  <i className="ri-arrow-right-line text-sm md:text-base"></i>
                </div>
              </a>
            </div>
          </div>

          <div className="flex-1"></div>
        </div>
      </div>
    </section>
  );
}
