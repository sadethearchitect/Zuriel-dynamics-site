import React from 'react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      title: "Discover",
      desc: "You share your goals, challenges, and where you want AI support."
    },
    {
      title: "Design",
      desc: "We map your system — the GPT, the workflow, and the automations."
    },
    {
      title: "Build & Integrate",
      desc: "We build the GPT, set up automations, test everything, and refine the flow."
    },
    {
      title: "Handoff & Training",
      desc: "You get documentation, a walkthrough, and simple instructions so everything feels natural."
    }
  ];

  return (
    <section id="process" className="py-24 bg-slate-50 relative border-t border-slate-200 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-20 text-center tracking-tight">How It Works</h2>
        
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-8 left-0 w-full h-0.5 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 -z-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col lg:items-center lg:text-center group">
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-slate-100 text-brand-primary flex items-center justify-center font-bold text-xl mb-8 shadow-sm group-hover:bg-brand-primary group-hover:text-white group-hover:border-brand-primary transition-all duration-300 relative z-10 group-hover:-translate-y-1 group-hover:shadow-lg">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-brand-primary transition-colors">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;