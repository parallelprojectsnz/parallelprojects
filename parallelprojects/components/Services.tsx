
'use client';

import { useState, useEffect, useRef } from 'react';

export default function Services() {
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false, false]);
  const sectionRef = useRef(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const services = [
    {
      title: "Design Integration",
      description: "We align cost, program, and buildability from day one—so design intent stays intact through delivery. Our integrated approach means that architects and clients can focus on design excellence while we handle the technical complexities of bringing their vision to life."
    },
    {
      title: "Precision Construction", 
      description: "Senior leadership on site. Technical fluency in materials, tolerances, and architectural details. Every element is executed with the precision and craft that ambitious projects demand, backed by decades of experience in complex builds."
    },
    {
      title: "Program Certainty",
      description: "Transparent decisions and clear timelines with risk mitigation built into every phase. We deliver predictable outcomes through disciplined planning, proactive communication, and systematic problem-solving that keeps projects on track."
    },
    {
      title: "Cost Alignment",
      description: "No surprises. Budget clarity from concept to completion with disciplined tracking. Our transparent approach to cost management ensures financial certainty while maintaining the quality and design integrity your project deserves."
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

    const servicesSection = sectionRef.current;
    if (servicesSection) {
      observer.observe(servicesSection);
    }

    return () => {
      if (servicesSection) {
        observer.unobserve(servicesSection);
      }
    };
  }, []);

  // Individual card animations
  useEffect(() => {
    const observers = cardRefs.current.map((cardRef, index) => {
      if (!cardRef) return null;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => {
                const newVisible = [...prev];
                newVisible[index] = true;
                return newVisible;
              });
            }, index * 200);
          }
        },
        { threshold: 0.3 }
      );
      
      observer.observe(cardRef);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  // Desktop auto-rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightedIndex((prev) => (prev + 1) % services.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [services.length]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-white">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              ref={el => cardRefs.current[index] = el}
              className={`group bg-transparent py-6 cursor-pointer transform transition-all duration-500 ease-in-out ${
                highlightedIndex === index 
                  ? 'scale-105 translate-y-[-4px]' 
                  : ''
              } ${
                visibleCards[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h3 className="text-xl md:text-xl font-medium mb-4 text-gray-900">
                {service.title}
              </h3>
              <p className="mb-6 leading-relaxed text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
