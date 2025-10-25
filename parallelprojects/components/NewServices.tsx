
'use client';

import { useState, useEffect } from 'react';

export default function NewServices() {
  const [isVisible, setIsVisible] = useState(false);

  const services = [
    {
      title: "Design Integration",
      description: "We work alongside architects from concept to completion, ensuring design intent is preserved through every construction decision. Our collaborative approach means fewer surprises and better outcomes for all stakeholders involved."
    },
    {
      title: "Precision Construction",
      description: "Every detail matters. Our experienced team delivers exceptional craftsmanship with meticulous attention to specifications, materials, and finishes that meet the highest standards of quality and durability."
    },
    {
      title: "Program Certainty",
      description: "Clear timelines, proactive communication, and systematic project management ensure your project stays on track. We deliver when we say we will, with transparent progress updates throughout the entire process."
    },
    {
      title: "Cost Alignment",
      description: "Transparent pricing and careful cost management from day one. No hidden surprises, no budget blowouts - just honest, upfront construction partnerships built on trust and accountability."
    }
  ];

  // Intersection observer for loading animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      observer.observe(servicesSection);
    }

    return () => {
      if (servicesSection) {
        observer.unobserve(servicesSection);
      }
    };
  }, []);

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className={`text-4xl lg:text-5xl font-light text-gray-900 mb-4 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '300ms' }}>
            Delivery
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl font-light transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '600ms' }}>
            Design-focused. Delivery-led. Built in Parallel.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group transition-all duration-1000 ease-in-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${900 + (index * 200)}ms` }}
            >
              <h3 className="text-xl font-medium text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}