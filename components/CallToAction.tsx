import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const CallToAction: React.FC = () => {
  const INTAKE_FORM_URL = "https://forms.gle/kRC2eksJNZUHtwAZA";
  const CONTACT_EMAIL = "zurieldynamics@gmail.com";

  return (
    <section className="py-24 bg-white relative overflow-hidden">
       {/* Background subtle texture */}
       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-40 pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight tracking-tight">
            Ready to build something intelligent, structured, and completely tailored?
          </h2>
          <p className="text-xl text-slate-600 mb-0 leading-relaxed font-light">
            Start your project intake below. We’ll review your details and guide you into the right service tier — whether it's a Mini GPT, a full Custom Build, or a Strategy Session.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-slate-50/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center text-lg">
              The intake helps us clarify:
            </h3>
            <ul className="space-y-4">
              {['What you want to create or automate', 'How it will support your business goals', 'Which build or strategy pathway fits best'].map((item, i) => (
                <li key={i} className="flex items-start text-slate-700">
                  <div className="w-2 h-2 rounded-full bg-brand-primary mt-2.5 mr-4 shrink-0 shadow-sm"></div>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50/80 backdrop-blur-sm p-8 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors">
             <h3 className="font-bold text-slate-900 mb-6 flex items-center text-lg">
               What happens next:
            </h3>
             <ul className="space-y-4">
              {[
                'A tailored recommendation within 24 hours',
                'Clear timeline + next steps',
                'Payment details based on your chosen tier'
              ].map((item, i) => (
                <li key={i} className="flex items-start text-slate-700">
                  <CheckCircle2 size={20} className="text-brand-primary mt-0.5 mr-4 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mb-16">
          <p className="text-2xl font-serif italic text-slate-800 leading-relaxed">
            "Your idea deserves structure. Your systems deserve clarity. And your business deserves intelligent support."
          </p>
        </div>

        {/* Unified CTA Section */}
        <div className="bg-slate-900 rounded-3xl p-10 md:p-14 shadow-2xl text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -ml-16 -mb-16"></div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-10 relative z-10">Let’s get started. Choose a path below:</h3>
          
          <div className="flex flex-col md:flex-row gap-5 justify-center items-stretch relative z-10">
            <a 
              href={INTAKE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center bg-brand-primary text-white px-6 py-4 rounded-xl font-semibold hover:bg-teal-600 transition-all shadow-lg hover:-translate-y-1 hover:shadow-teal-900/20"
            >
              Start Your Intake — Begin My Build
            </a>
            
            <a 
              href={INTAKE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center bg-white text-slate-900 px-6 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-lg hover:-translate-y-1"
            >
              Book My Strategy Session
            </a>

             <a 
              href={INTAKE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center border-2 border-slate-700 text-slate-300 px-6 py-4 rounded-xl font-semibold hover:bg-slate-800 hover:border-slate-600 hover:text-white transition-all hover:-translate-y-1"
            >
              Let’s Build It
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CallToAction;