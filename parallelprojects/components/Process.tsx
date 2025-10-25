
'use client';

import { useState, useEffect } from 'react';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const steps = [
    {
      number: "01",
      title: "Alignment",
      description: "Design review, cost modelling, and program integration to resolve conflicts before ground breaks. understanding design intent, cost modeling, early collaboration, and preemptive thinking."
    },
    {
      number: "02", 
      title: "Integration",
      description: "Technical coordination, material specification, and trade sequencing; every detail mapped to delivery. We translate design vision into buildable reality through meticulous planning."
    },
    {
      number: "03",
      title: "Execution", 
      description: "Senior leadership on-site; daily tracking and real-time decisions with the design team."
    },
    {
      number: "04",
      title: "Delivery",
      description: "Final inspections, handover documentation, and warranty support. Built exactly as designed. We conduct thorough quality checks, provide comprehensive documentation, and ensure seamless handover to clients with ongoing support."
    }
  ];

  const processSteps = [
    {
      number: "01",
      title: "Alignment",
      description: "Design review, cost modelling, and program integration to resolve conflicts before ground breaks. understanding design intent, cost modeling, early collaboration, and preemptive thinking. We work directly with architects to understand design intent, then model realistic costs and construction sequences. This early collaboration identifies potential issues and ensures your vision remains intact while staying within budget and timeline parameters."
    },
    {
      number: "02", 
      title: "Integration",
      description: "Technical coordination, material specification, and trade sequencing; every detail mapped to delivery. We translate design vision into buildable reality through meticulous planning. Our team develops comprehensive construction documentation, coordinates with all trades, and creates detailed material schedules. We establish clear communication protocols and quality benchmarks that keep everyone aligned throughout the build process."
    },
    {
      number: "03",
      title: "Execution", 
      description: "Senior leadership on-site; daily tracking and real-time decisions with the design team. Our experienced project managers are present every day, monitoring progress and quality while maintaining direct communication with architects. We make informed decisions quickly, keeping projects moving forward without compromising design integrity or craftsmanship standards."
    },
    {
      number: "04",
      title: "Delivery",
      description: "Final inspections, handover documentation, and warranty support. Built exactly as designed. We conduct thorough quality checks, provide comprehensive documentation, and ensure seamless handover to clients. Our commitment extends beyond completion with ongoing warranty support and maintenance guidance to protect your investment for years to come."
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

    const processSection = document.getElementById('process');
    if (processSection) {
      observer.observe(processSection);
    }

    return () => {
      if (processSection) {
        observer.unobserve(processSection);
      }
    };
  }, []);

  // Auto-rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [steps.length]);

  return (
    <section id="process" className="py-24 pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className={`text-4xl lg:text-5xl font-light text-gray-900 mb-4 transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '300ms' }}>
            Process
          </h2>
          <p className={`text-xl text-gray-600 max-w-3xl font-light transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '600ms' }}>
            Four phases. Complete alignment. Zero surprises.
          </p>
        </div>

        {/* Process Steps Grid */}
        <div className="grid lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`group transition-all duration-500 ease-in-out transform ${
                activeStep === index 
                  ? 'scale-105 translate-y-[-4px]' 
                  : ''
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${900 + (index * 200)}ms` }}
            >
              <div className="text-3xl font-light text-black mb-6">
                {step.number}
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {index === 2 
                  ? "Senior leadership on-site; daily tracking and real-time decisions. With decades of experience we maintain constant communication, ensuring design integrity is preserved throughout."
                  : index === 3
                  ? "Final inspections, handover documentation, and warranty support. Built exactly as designed. We conduct thorough quality checks, provide comprehensive project documentation, and ensure seamless handover to clients."
                  : step.description
                }
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
