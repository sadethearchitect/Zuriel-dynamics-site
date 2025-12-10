import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles, Command } from 'lucide-react';

const Hero: React.FC = () => {
  const [showChat1, setShowChat1] = useState(false);
  const [showChat2, setShowChat2] = useState(false);

  // External Links
  const INTAKE_FORM_URL = "https://forms.gle/kRC2eksJNZUHtwAZA";

  useEffect(() => {
    // Staggered animation for chat bubbles
    const t1 = setTimeout(() => setShowChat1(true), 500);
    const t2 = setTimeout(() => setShowChat2(true), 1500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      window.history.pushState(null, '', href);
    } else {
        window.location.href = href;
    }
  };

  return (
    <section className="relative pt-36 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50/50">
      {/* Premium Background Decor */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-[800px] h-[800px] bg-gradient-to-br from-teal-100/40 to-slate-100/0 rounded-full blur-[100px] opacity-70 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-50/50 to-slate-50/0 rounded-full blur-[80px] opacity-60 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Copy */}
          <div className="animate-fade-in-up max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-white border border-slate-200 rounded-full px-4 py-1.5 mb-8 shadow-sm backdrop-blur-sm hover:border-brand-primary/30 transition-colors cursor-default">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
              </span>
              <span className="text-xs font-semibold text-slate-600 tracking-wide uppercase">Available for New Projects</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tight font-serif">
              AI Strategy That Turns Ideas Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-teal-500 relative">
                Systems.
              </span>
            </h1>

            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-light text-balance">
              We help founders and teams streamline their work with custom GPTs, intelligent workflows, and clear automation strategies. Save time without the overwhelm.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={INTAKE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-slate-900 text-white px-8 py-4 rounded-xl font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-base group"
              >
                Start Your Intake
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#services"
                onClick={(e) => handleSmoothScroll(e, '#services')}
                className="inline-flex items-center justify-center bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-medium hover:bg-slate-50 hover:border-slate-300 transition-all text-base shadow-sm hover:shadow-md"
              >
                View Services
              </a>
            </div>

            <div className="mt-12 flex items-center space-x-4 text-sm text-slate-500 font-medium">
              <span className="flex items-center"><Command className="w-4 h-4 mr-2 text-brand-primary"/> Custom GPTs</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="flex items-center"><Sparkles className="w-4 h-4 mr-2 text-brand-primary"/> Workflow Strategy</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className="flex items-center"> Automation</span>
            </div>
          </div>

          {/* Right: Visual (High-End Chat Interface) */}
          <div className="relative animate-fade-in-up delay-200 hidden lg:block">
            <div className="relative w-full max-w-md mx-auto aspect-[4/5] lg:aspect-square animate-float">
              {/* Card Container */}
              <div className="absolute inset-0 bg-white/60 backdrop-blur-xl rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-white/60 flex flex-col overflow-hidden ring-1 ring-slate-900/5">
                {/* Header */}
                <div className="h-20 bg-white/40 border-b border-slate-100/50 flex items-center px-8 justify-between backdrop-blur-md">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                  </div>
                  <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400">Zuriel AI Strategist</div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 p-8 space-y-6 flex flex-col justify-end">
                  
                  {/* Message 1 (User) */}
                  <div className={`flex justify-end transition-all duration-700 transform ${showChat1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <div className="bg-slate-100 text-slate-800 px-6 py-4 rounded-2xl rounded-tr-sm text-sm font-medium leading-relaxed max-w-[90%] shadow-sm border border-slate-50">
                      <p>My team is drowning in emails. I need a way to sort and draft replies automatically.</p>
                    </div>
                  </div>

                  {/* Message 2 (AI) */}
                  <div className={`flex justify-start relative transition-all duration-700 delay-100 transform ${showChat2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    <div className="absolute -left-3 top-0 w-1 h-full bg-gradient-to-b from-brand-primary to-transparent rounded-full opacity-20"></div>
                    <div className="pl-4 w-full">
                      <div className="bg-gradient-to-br from-brand-primary to-teal-700 text-white px-6 py-5 rounded-2xl rounded-tl-sm text-sm font-medium leading-relaxed shadow-lg shadow-teal-900/10">
                        <div className="flex items-center space-x-2 mb-3 opacity-90 border-b border-white/20 pb-2">
                          <Sparkles size={14} />
                          <span className="text-[10px] uppercase tracking-wider font-bold">Strategy Generated</span>
                        </div>
                        <p className="mb-3">We've designed a workflow: Typeform intake → GPT Analysis → Draft saved to Notion.</p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="bg-white/10 px-2 py-1 rounded text-[10px] font-mono border border-white/5">Zapier</span>
                          <span className="bg-white/10 px-2 py-1 rounded text-[10px] font-mono border border-white/5">OpenAI</span>
                          <span className="bg-white/10 px-2 py-1 rounded text-[10px] font-mono border border-white/5">Gmail</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Input Simulation */}
                <div className="p-6 border-t border-slate-100/50 bg-white/30">
                  <div className="h-12 bg-white/50 rounded-xl border border-slate-200/60 w-full flex items-center px-4 shadow-inner">
                     <div className="w-20 h-2 bg-slate-200 rounded-full opacity-50"></div>
                  </div>
                </div>

              </div>

              {/* Decorative Elements */}
              <div className="absolute -z-10 top-20 -right-12 w-32 h-32 bg-teal-400 rounded-full blur-[60px] opacity-20 animate-pulse-slow"></div>
              <div className="absolute -z-10 bottom-10 -left-12 w-40 h-40 bg-indigo-400 rounded-full blur-[60px] opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;