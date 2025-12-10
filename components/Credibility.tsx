import React from 'react';
import { Quote } from 'lucide-react';

const Credibility: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-900/30 rounded-full blur-[120px] -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/30 rounded-full blur-[100px] -ml-32 -mb-32"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block mb-10">
             <span className="px-4 py-1.5 rounded-full border border-slate-700 text-slate-300 text-xs font-medium uppercase tracking-widest backdrop-blur-sm bg-slate-800/30">
                Client Philosophy
             </span>
        </div>
        
        <div className="relative inline-block max-w-3xl">
          <Quote className="text-brand-primary w-16 h-16 absolute -top-12 -left-8 opacity-20 rotate-180" />
          <blockquote className="text-3xl md:text-5xl lg:text-6xl font-serif leading-[1.15] mb-12 relative z-10 text-slate-100">
            Clients work with Zuriel Dynamics because they want <span className="text-brand-primary italic">clarity</span>, not jargon. Every system is built to be human-friendly, purposeful, and easy to use.
          </blockquote>
          
          <div className="flex flex-col items-center space-y-4">
             <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
             <p className="text-slate-400 font-light tracking-wide text-sm uppercase">Simplicity • Strategy • Scale</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credibility;