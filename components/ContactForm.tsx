import React from 'react';

const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200 scroll-mt-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">Start Your Intake</h2>
          <p className="text-lg text-slate-600 mt-4 font-light">Tell us a bit about your goals so we can recommend the right path.</p>
        </div>

        <form className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200/60 space-y-8 relative overflow-hidden" onSubmit={(e) => e.preventDefault()}>
          {/* Subtle noise texture on the form card */}
          <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none"></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700">Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all bg-slate-50 hover:bg-white placeholder:text-slate-400"
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-3">
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all bg-slate-50 hover:bg-white placeholder:text-slate-400"
                placeholder="jane@company.com"
              />
            </div>
          </div>

          <div className="relative z-10 space-y-3">
            <label htmlFor="service" className="block text-sm font-semibold text-slate-700">Service Needed</label>
            <div className="relative">
              <select 
                id="service" 
                className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all bg-slate-50 hover:bg-white appearance-none text-slate-700 cursor-pointer"
              >
                <option>Mini GPT Build ($397)</option>
                <option>Custom GPT + Automations (starts at $997)</option>
                <option>AI Strategy & Skills ($147/session)</option>
                <option>I'm not sure yet</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          <div className="relative z-10 space-y-3">
            <label htmlFor="budget" className="block text-sm font-semibold text-slate-700">Budget Range</label>
            <div className="relative">
              <select 
                id="budget" 
                className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all bg-slate-50 hover:bg-white appearance-none text-slate-700 cursor-pointer"
              >
                <option>Under $500</option>
                <option>$500 – $1,500</option>
                <option>$1,500 – $3,000</option>
                <option>$3,000+</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          <div className="relative z-10 space-y-3">
            <label htmlFor="message" className="block text-sm font-semibold text-slate-700">Project Details</label>
            <textarea 
              id="message" 
              rows={4} 
              className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none transition-all bg-slate-50 hover:bg-white resize-none placeholder:text-slate-400"
              placeholder="Tell us a bit about what you want to build or what problem you're solving..."
            ></textarea>
          </div>

          <button 
            type="button" 
            className="relative z-10 w-full bg-slate-900 text-white font-semibold py-4 rounded-xl hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl text-lg transform active:scale-[0.99] group"
          >
            Let’s Build It
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;