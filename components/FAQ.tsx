import React from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      q: "What is a custom GPT and how can it help my business?",
      a: "A custom GPT is a tailored AI assistant designed around your specific workflows, offers, and language. Instead of using a generic chatbot, we design prompts, rules, and structures so the GPT helps you draft messages, organize tasks, respond to clients, or generate content in a way that fits your business perfectly."
    },
    {
      q: "Do you only work with ChatGPT, or do you use tools like Google Gemini too?",
      a: "We design systems around the best tool for the job. We primarily use ChatGPT and Google Gemini for the intelligence layer, and connect them to simple tools you already use like Notion, Gmail, or Slack. The goal is not more complexity, but a calm, realistic AI workflow."
    },
    {
      q: "Is this right for a small business or solo founder?",
      a: "Yes, absolutely. Zuriel Dynamics is specifically built for solo founders, coaches, and small teams who need AI systems that feel human and practical. If you’re overwhelmed by tools but know you need better workflows, this is for you."
    },
    {
      q: "How long does a build typically take?",
      a: "A Mini GPT Build takes 48-72 hours. A full Custom System Build typically takes 5-10 days, allowing time for deep dive mapping, building, testing, and your training session."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl shadow-sm border border-slate-100 mb-6 text-brand-primary">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-slate-900">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-6">
          {faqs.map((item, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-lg font-bold text-slate-900 mb-3 flex justify-between items-start">
                {item.q}
              </h3>
              <p className="text-slate-600 leading-relaxed font-light">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;