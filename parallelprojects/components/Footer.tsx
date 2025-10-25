
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [logoVisible, setLogoVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const footerTop = footer.offsetTop;
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        
        if (scrollY + windowHeight >= footerTop + 200) {
          setLogoVisible(true);
          // Add delay for content animation
          setTimeout(() => {
            setContentVisible(true);
          }, 500);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className="bg-[#444637] text-white py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 gap-16 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <img 
              src="https://static.readdy.ai/image/61b1157097557c314cd7fb993fe63ff1/45e2ac33b6f57ae46b752b8a28272d99.png" 
              alt="Parallel" 
              className={`h-16 w-auto mb-8 filter brightness-0 invert transition-all duration-1000 ease-out ${
                logoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            />
            <div className={`transition-all duration-1000 ease-out ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <p className="text-gray-300 text-xl leading-relaxed mb-8 max-w-lg">
                For design leaders and partners who won't compromise. Clarity up-front. Alignment throughout. Delivery without drama.
              </p>
              <span className="text-sm text-gray-400">Aligned to Deliver</span>
            </div>
          </div>

          {/* Empty space where Quick Links was */}
          <div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-medium text-white mb-8 text-lg">Get in Touch</h3>
            <div className="space-y-6">
              <div>
                <div className="font-medium text-white mb-2">Tom Bridgewater</div>
                <div className="text-gray-400 mb-2 text-sm">Project Delivery</div>
                <a 
                  href="mailto:tom@parallelprojects.co.nz" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer text-sm block mb-1"
                >
                  tom@parallelprojects.co.nz
                </a>
                <a 
                  href="tel:+64212743430" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer text-sm"
                >
                  +64 21 274 3430
                </a>
              </div>
              <div>
                <div className="font-medium text-white mb-2">Lance Zonneveld</div>
                <div className="text-gray-400 mb-2 text-sm">Cost & Procurement</div>
                <a 
                  href="mailto:lance@parallelprojects.nz" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer text-sm block mb-1"
                >
                  lance@parallelprojects.nz
                </a>
                <a 
                  href="tel:+64274046729" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer text-sm"
                >
                  +64 27 404 6729
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-600 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400 mb-4 md:mb-0">
            © 2025 Parallel Projects. All rights reserved.
          </div>
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <span className="hover:text-white transition-colors duration-200 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors duration-200 cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
