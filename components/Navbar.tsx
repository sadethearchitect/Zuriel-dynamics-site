import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
    isScrolled 
      ? 'bg-white/90 backdrop-blur-xl border-slate-200 py-3 shadow-sm' 
      : 'bg-transparent border-transparent py-6'
  }`;

  const INTAKE_FORM_URL = "https://forms.gle/kRC2eksJNZUHtwAZA";

  // Explicit links matching the section IDs in App.tsx
  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      setMobileMenuOpen(false);
      
      // Robust manual offset calculation to ensure it lands correctly below the fixed header
      const headerOffset = 100; // 100px provides nice breathing room below the fixed nav
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // Update URL without jumping
      window.history.pushState(null, '', href);
    } else {
        // Fallback if element not found (should not happen, but safe fallback)
        window.location.href = href;
    }
  };

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div className="flex flex-col group cursor-default">
            {!logoError ? (
              <img 
                src="logo.png" 
                alt="Zuriel Dynamics" 
                className="h-12 w-auto object-contain"
                onError={() => setLogoError(true)}
              />
            ) : (
              <>
                <h1 className="text-xl font-serif font-bold tracking-tight text-slate-900 group-hover:text-brand-primary transition-colors duration-300">
                  Zuriel Dynamics
                </h1>
                <span className="text-[10px] font-semibold text-brand-primary tracking-[0.2em] uppercase mt-0.5 opacity-90">
                  Human Insight. AI Precision.
                </span>
              </>
            )}
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <a 
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm font-medium text-slate-600 hover:text-brand-primary transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-brand-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left cursor-pointer"
              >
                {item.name}
              </a>
            ))}
            <a 
              href={INTAKE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-brand-primary transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
            >
              Start Intake
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-900 hover:text-brand-primary transition-colors p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 absolute w-full px-6 py-8 shadow-xl flex flex-col space-y-6 animate-fade-in-up">
          {navLinks.map((item) => (
             <a 
                key={item.name}
                href={item.href} 
                onClick={(e) => handleNavClick(e, item.href)}
                className="block text-lg text-slate-700 font-medium hover:text-brand-primary cursor-pointer"
             >
                {item.name}
             </a>
          ))}
          <a 
            href={INTAKE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-center bg-brand-dark text-white font-medium px-5 py-3 rounded-lg shadow-lg"
          >
            Start Intake
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;