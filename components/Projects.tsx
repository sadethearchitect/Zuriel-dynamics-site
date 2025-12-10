import React from 'react';
import { PenTool, Layers, Users } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-16 text-center tracking-tight">Example Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project A */}
          <div className="group bg-white p-8 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
            <div className="absolute top-8 right-8 text-slate-200 group-hover:text-brand-primary/20 transition-colors">
              <PenTool size={48} strokeWidth={1} />
            </div>
            <div className="text-[10px] font-bold text-brand-primary tracking-widest uppercase mb-4 opacity-80 border-b border-brand-primary/20 inline-block pb-1">Content Strategy</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4 font-serif group-hover:text-brand-primary transition-colors">GPT Assistant for a Content Creator</h3>
            <p className="text-slate-600 leading-relaxed font-light">
              A GPT trained on tone, messaging, and style. Handles repurposing, drafting, and Q&A to save 10+ hours a week.
            </p>
          </div>

          {/* Project B */}
          <div className="group bg-white p-8 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
             <div className="absolute top-8 right-8 text-slate-200 group-hover:text-brand-primary/20 transition-colors">
              <Layers size={48} strokeWidth={1} />
            </div>
            <div className="text-[10px] font-bold text-brand-primary tracking-widest uppercase mb-4 opacity-80 border-b border-brand-primary/20 inline-block pb-1">Operations</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4 font-serif group-hover:text-brand-primary transition-colors">Automated Workflow for a Solo Founder</h3>
            <p className="text-slate-600 leading-relaxed font-light">
              Typeform → Notion database → email tags → AI summary. A full clarity system built for daily flow and client onboarding.
            </p>
          </div>

          {/* Project C */}
          <div className="group bg-white p-8 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative">
             <div className="absolute top-8 right-8 text-slate-200 group-hover:text-brand-primary/20 transition-colors">
              <Users size={48} strokeWidth={1} />
            </div>
            <div className="text-[10px] font-bold text-brand-primary tracking-widest uppercase mb-4 opacity-80 border-b border-brand-primary/20 inline-block pb-1">Education</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4 font-serif group-hover:text-brand-primary transition-colors">Team AI Training</h3>
            <p className="text-slate-600 leading-relaxed font-light">
              A live session that helped a non-technical team use AI for documentation and support, streamlining internal knowledge sharing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;