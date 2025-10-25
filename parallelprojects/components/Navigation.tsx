
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [navBackground, setNavBackground] = useState('transparent');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animation trigger
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      const contactSection = document.getElementById('contact');
      
      // Only change background if we've actually scrolled
      if (scrollY < 50) {
        // At the very top - always transparent
        setNavBackground('transparent');
      } else if (scrollY < heroHeight - 100) {
        // In hero section but scrolled a bit - transparent
        setNavBackground('transparent');
      } else if (contactSection) {
        const contactTop = contactSection.offsetTop;
        if (scrollY >= contactTop - 100) {
          // In contact section - blue background
          setNavBackground('blue');
        } else {
          // In other sections - white background
          setNavBackground('white');
        }
      } else {
        // Default white for other sections
        setNavBackground('white');
      }
    };

    // Set initial state to transparent
    setNavBackground('transparent');
    
    window.addEventListener('scroll', handleScroll);
    
    // Small delay before checking scroll position to ensure page is loaded
    setTimeout(() => {
      handleScroll();
    }, 100);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const getNavClasses = () => {
    switch (navBackground) {
      case 'transparent':
        return 'bg-transparent';
      case 'blue':
        return 'bg-[#D1DBEA] shadow-sm';
      default:
        return 'bg-white shadow-sm';
    }
  };

  const getTextClasses = () => {
    return navBackground === 'transparent' ? 'text-white' : 'text-gray-900';
  };

  const getHoverClasses = () => {
    return navBackground === 'transparent' ? 'hover:text-gray-200' : 'hover:text-gray-600';
  };

  return (
    // Hide navigation completely on mobile (hidden lg:block), show only on desktop
    <nav className={`hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${getNavClasses()}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Desktop navigation */}
          <div className="flex items-center space-x-8 ml-auto mr-4">
            <a 
              href="#contact" 
              className={`${getTextClasses()} ${getHoverClasses()} cursor-pointer transition-all duration-1000 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ 
                transitionDelay: isVisible ? '800ms' : '0ms'
              }}
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
