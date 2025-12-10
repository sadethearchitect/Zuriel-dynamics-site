import React from 'react';
import { CheckCircle2, Layout, Users, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section 1: Who This Is For */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">
          <div>
             <div className="inline-flex items-center space-x-2 bg-slate-100 rounded-full px-3 py-1 mb-6">
                <Users size={14} className="text-brand-primary" />
                <span className="text-xs font-bold text-slate-600 tracking-wider uppercase">Target Audience</span>
              </div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
              For founders who need clarity, <br /><span className="text-brand-muted italic">not just more tools.</span>
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed mb-8">
              This is for coaches, service providers, and small teams who feel buried under admin, content, and client work. You need one calm system instead of ten disconnected apps.
            </p>
            <ul className="space-y-4">
              {[
                "You have ideas but no clear structure.",
                "You are tired of rebuilding the same tasks and workflows.",
                "You want AI that feels human and realistic, not overengineered.",
                "You need clarity and a simple system, not more software."
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <div className="mt-1 mr-4 flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-brand-primary" />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-transparent rounded-3xl transform rotate-3 scale-105"></div>
             <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative shadow-xl">
                <div className="flex items-center gap-4 mb-6 border-b border-slate-200 pb-6">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-primary">
                    <Layout size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">The Zuriel Approach</h3>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">System Design</p>
                  </div>
                </div>
                <div className="space-y-4 text-slate-600 leading-relaxed font-light">
                  <p>
                    We don't just "plug in AI." We act as your systems architect.
                  </p>
                  <p>
                    <strong>1. Audit:</strong> We map your current chaos.<br/>
                    <strong>2. Design:</strong> We build the logic and prompt engineering.<br/>
                    <strong>3. Build:</strong> We connect it to your real-world tools.
                  </p>
                  <div className="pt-4 flex items-center gap-2 text-sm font-medium text-brand-primary">
                    <Sparkles size={16} />
                    <span>Human Insight. AI Precision.</span>
                  </div>
                </div>
             </div>
          </div>
        </div>

        {/* Section 2: About Zuriel Dynamics */}
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center md:text-left relative overflow-hidden">
          {/* Decor */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-white">About Zuriel Dynamics</h2>
              <div className="w-12 h-1 bg-brand-primary rounded-full md:mx-0 mx-auto"></div>
              <p className="text-lg text-slate-300 leading-relaxed font-light">
                Zuriel Dynamics is an <strong>AI systems studio</strong> built to help founders turn messy ideas into clean, efficient workflows. We blend human insight with AI precision to help you streamline operations, build <strong>custom GPT tools</strong>, and unlock clarity in your business.
              </p>
            </div>
             <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
                <h3 className="text-lg font-bold text-white mb-4">Our Core Philosophy</h3>
                <p className="text-slate-400 font-light italic">
                  "Every system we design is intentional, doable, and aligned with how you actually work. Technology should serve the human, not the other way around."
                </p>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;