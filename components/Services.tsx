import React from 'react';
import { Zap, Workflow, Mic, Star, Layout } from 'lucide-react';

const Services: React.FC = () => {
  const INTAKE_FORM_URL = "https://forms.gle/kRC2eksJNZUHtwAZA";
  const CONTACT_EMAIL = "zurieldynamics@gmail.com";

  return (
    <section id="services" className="py-24 bg-white relative scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 tracking-tight">Services & Pricing</h2>
          <p className="text-lg text-slate-600 font-light leading-relaxed">
            Three clear ways to streamline your work — from simple tools to full system builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-stretch">
          
          {/* Card 1: Mini GPT */}
          <div className="group bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 flex flex-col hover:-translate-y-1 relative overflow-hidden">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl shadow-sm flex items-center justify-center text-brand-primary mb-8 border border-slate-100 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
              <Zap size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">Mini GPT Build</h3>
            <div className="flex items-baseline mb-1">
               <span className="text-3xl font-bold text-slate-900 tracking-tight">$397</span>
            </div>
            <p className="text-xs text-brand-primary font-bold uppercase tracking-wide mb-6">Delivery: 48–72 hours</p>
            
            <div className="w-full h-px bg-slate-100 mb-6"></div>
            
            <p className="text-slate-600 leading-relaxed mb-8 flex-grow font-light">
              A fast, personalized GPT built for one specific use case. Includes basic tuning, one knowledge upload, clear instructions, and a short handoff video.
            </p>
            <a 
              href={INTAKE_FORM_URL} 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center py-4 px-6 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:border-brand-primary hover:text-brand-primary hover:bg-white transition-all"
            >
              Begin My Build
            </a>
          </div>

          {/* Card 2: Custom GPT + Automations (Featured) */}
          <div className="group bg-slate-900 rounded-3xl p-8 lg:p-10 border border-slate-800 text-white shadow-2xl relative overflow-hidden flex flex-col xl:-my-4 z-10 hover:-translate-y-2 transition-all duration-300">
             {/* Gradient Accent & Noise */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-primary to-teal-400"></div>
            <div className="absolute inset-0 bg-noise opacity-10 pointer-events-none"></div>
            
            <div className="absolute top-6 right-6">
                <div className="flex items-center space-x-1 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <Star size={12} className="text-yellow-400 fill-current" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-white">Popular Choice</span>
                </div>
            </div>

            <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-teal-400 mb-8 border border-slate-700 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-teal-900/20">
              <Workflow size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 font-serif">Custom GPT + Automations</h3>
             <div className="flex items-baseline mb-1">
               <span className="text-4xl font-bold text-teal-50 tracking-tight">Starting at $997</span>
            </div>
            <p className="text-xs text-teal-300 font-bold uppercase tracking-wide mb-6">Delivery: 5–10 days</p>
            
            <div className="w-full h-px bg-slate-800 mb-6"></div>

            <p className="text-slate-300 leading-relaxed mb-8 flex-grow font-light">
              Our signature build. A fully trained GPT plus 1–3 automations connecting your tools — forms, email, Notion, CRMs, or docs. Includes workflow mapping, knowledge base, guardrails, and training.
            </p>
            <a 
              href={INTAKE_FORM_URL} 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center py-4 px-6 rounded-xl bg-gradient-to-r from-brand-primary to-teal-600 text-white font-semibold hover:shadow-lg hover:shadow-teal-500/30 transition-all border border-transparent"
            >
              Get My Project Started
            </a>
          </div>

          {/* Card 3: AI Strategy & Skills */}
          <div className="group bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 flex flex-col hover:-translate-y-1">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl shadow-sm flex items-center justify-center text-brand-primary mb-8 border border-slate-100 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
              <Mic size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">AI Strategy & Skills</h3>
             <div className="flex items-baseline mb-1">
               <span className="text-3xl font-bold text-slate-900 tracking-tight">$147</span>
               <span className="ml-2 text-slate-500 font-medium">/ session</span>
            </div>
            <p className="text-xs text-brand-primary font-bold uppercase tracking-wide mb-6">Within 3–5 days</p>
            
            <div className="w-full h-px bg-slate-100 mb-6"></div>

            <p className="text-slate-600 leading-relaxed mb-8 flex-grow font-light">
              A one-hour live strategy session to clarify your workflow, identify what to automate, and show you exactly how to use AI effectively. Includes replay and prompt resources.
            </p>
            <a 
              href={INTAKE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center py-4 px-6 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:border-brand-primary hover:text-brand-primary hover:bg-white transition-all"
            >
              Book My Strategy Session
            </a>
          </div>

          {/* Card 4: AI-Powered Landing Page Add-On */}
          <div className="group bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 transition-all duration-300 hover:shadow-xl hover:border-brand-primary/30 flex flex-col hover:-translate-y-1 relative overflow-hidden">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl shadow-sm flex items-center justify-center text-brand-primary mb-8 border border-slate-100 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
              <Layout size={28} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2 font-serif">AI-Powered Landing Page Add-On</h3>
            <div className="flex items-baseline mb-1">
               <span className="text-3xl font-bold text-slate-900 tracking-tight">$295</span>
            </div>
            
            <div className="w-full h-px bg-slate-100 my-6"></div>
            
            <p className="text-slate-600 leading-relaxed mb-6 font-light">
              A streamlined, professional landing page designed to showcase your custom GPT system. Built inside Google AI Studio, this page gives your AI tool a clear, conversion-ready home so users understand what it does and how to take action. Perfect for founders, creators, and small teams needing a simple digital hub without building a full website.
            </p>

            <ul className="space-y-3 mb-8 flex-grow">
              {[
                "One-page AI-powered landing page tailored to your GPT",
                "Clear hero section explaining the tool’s purpose",
                "Benefit-focused “How it Helps You” section",
                "Mobile-responsive, modern layout that loads fast",
                "CTA buttons linking to your intake form or workflow",
                "SEO-friendly structure to support discoverability"
              ].map((item, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600 font-light">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 mr-3 shrink-0"></div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto">
                <a 
                  href={INTAKE_FORM_URL} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-4 px-6 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:border-brand-primary hover:text-brand-primary hover:bg-white transition-all"
                >
                  Add to My Build
                </a>
                <p className="text-xs text-slate-400 mt-4 text-center font-medium leading-snug">
                  SEO-optimized structure tailored to your specific business, audience, and niche.
                </p>
            </div>
          </div>

        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm bg-slate-50 inline-block px-6 py-3 rounded-full border border-slate-200 shadow-sm">
            <span className="font-semibold text-slate-700">Not sure?</span> Every project starts with a free 20-minute discovery call to ensure we're a perfect fit.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;