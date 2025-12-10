import React from 'react';
import { Mail, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  const INTAKE_FORM_URL = "https://forms.gle/kRC2eksJNZUHtwAZA";
  const CONTACT_EMAIL = "zurieldynamics@gmail.com";

  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col items-center text-center mb-16">
           {/* Bonus Short CTA */}
            <div className="mb-12 max-w-lg mx-auto bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors">
            <h4 className="font-serif font-bold text-xl text-slate-900 mb-3">Have an idea you’re ready to bring to life?</h4>
            <p className="text-slate-600 mb-6 text-sm font-light">
                Start your intake and we’ll help you turn it into a structured, intelligent solution.
            </p>
            <a 
              href={INTAKE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-slate-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-brand-primary transition-colors shadow-sm"
            >
                Start Your Intake <ArrowRight size={16} className="ml-2" />
            </a>
            </div>

            <div className="flex items-center space-x-6 mb-8">
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-slate-400 hover:text-brand-primary transition-colors hover:scale-110 transform duration-200">
                <Mail size={24} />
            </a>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center w-full border-t border-slate-100 pt-8 text-sm text-slate-500">
                <p className="font-medium text-slate-900">© Zuriel Dynamics LLC — All Rights Reserved.</p>
                <p className="mt-2 md:mt-0 font-light">
                Designed for Clarity. Built for Scale.
                </p>
            </div>
        </div>
        
        {/* Large Watermark */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03]">
             <h1 className="text-[12rem] md:text-[18rem] font-serif font-bold text-center leading-none tracking-tighter text-slate-900 whitespace-nowrap">
                ZURIEL
             </h1>
        </div>

      </div>
    </footer>
  );
};

export default Footer;