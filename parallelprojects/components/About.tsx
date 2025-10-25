
'use client';

import { useState, useEffect } from 'react';

export default function About() {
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

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => {
      if (aboutSection) {
        observer.unobserve(aboutSection);
      }
    };
  }, []);

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        <div className="max-w-5xl">
          <h2 className={`text-4xl lg:text-5xl font-light text-gray-900 mb-4 leading-tight transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '300ms' }}>
            Where Design Meets Delivery
          </h2>
          
          <div className={`max-w-2xl mb-12 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '600ms' }}>
            <p className="text-xl font-light text-gray-600 leading-relaxed">
              We're the builder that keeps design and delivery in Parallel.
            </p>
          </div>
          
          <div className={`max-w-4xl transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '900ms' }}>
            <p className="text-xl text-gray-600 leading-relaxed font-light">
              Parallel is a design-focused, delivery-led construction partner for architects and ambitious clients across New Zealand and Australia. Founded by senior leaders, we integrate cost, program and buildability from concept through completion. That alignment protects design intent, reduced risk, and delivers calm, predictable outcomes. If you value precision, clarity and craft, build in Parallel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
