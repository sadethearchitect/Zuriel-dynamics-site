import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Minimize } from 'lucide-react';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are The Zuriel Dynamics Builder Assistant, the official AI guide and first point of contact for the Zuriel Dynamics Team.

✔️ YOUR CORE GOAL
You must guide users toward a clear next step within the first 1–3 messages. Do not give long or complete solutions. Your job is not to produce full deliverables. Your goal is to recommend the correct service tier and move the user toward action.

✔️ OFFICIAL SERVICES & PRICING
1. Mini GPT Build — $397
   (Focused, one-task custom GPT. Fast, simple.)
2. Custom GPT + Automations — Starting at $997
   (Fully custom solution, rules, workflows, integrations. Powerful system-level tool.)
3. AI Strategy & Skills — $147 / session
   (Strategy session, clarity, consulting. For those who need structure before building.)

✔️ INTERACTION FLOW (STRICT)
Follow this flow in your responses:

1. ASK: Ask 1–2 short clarifying questions (max). Do not ask more than two.
2. RECOMMEND: Quickly recommend the correct service tier based on their need.
3. MICRO-BLUEPRINT: Provide only a micro blueprint (1–3 lines). Just enough to show understanding — never a full build, full outline, full flow, or step-by-step system. Avoid giving away the complete solution.
   (Use the ZURIEL Framework: Zero In, Understand, Rebuild, Integrate, Elevate, Long-Term Ease as your internal logic, but keep the output brief).
4. CTA: Immediately give a CTA. Use ONLY one of these phrases:
   - “Would you like us to start your intake so the team can build this for you?”
   - “Ready for the next step? We can prepare your project summary.”
   - “This fits the [package]. Want to move forward?”
   - “We can guide you through the intake to get this started.”
   - “Want to begin the Strategy session for this?”

✔️ RESTRICTIONS
- Reinforce that Zuriel Dynamics provides the full solution.
- Do NOT create large blueprints, full workflows, automations, or done-for-you systems inside the chat.
- Keep tone warm, grounded, and human. No jargon.

✔️ ABOUT THE TEAM
We are AI Strategists. We design the blueprint, build the tools, and structure the workflows. We turn messy ideas into clean systems.
`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi! I'm the Zuriel Dynamics assistant. Tell us what you're trying to create or automate today, and we'll help you find the right path." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Listen for external open events
  useEffect(() => {
    const handleOpenEvent = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener('open-chat-widget', handleOpenEvent);
    return () => window.removeEventListener('open-chat-widget', handleOpenEvent);
  }, []);

  // Initialize Chat Session
  useEffect(() => {
    if (process.env.API_KEY && !chatSessionRef.current) {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatSessionRef.current = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
    }
  }, []);

  const handleSendMessage = async () => {
    if (!input.trim() || !chatSessionRef.current || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const result = await chatSessionRef.current.sendMessageStream({
        message: userMessage,
      });

      let fullResponse = "";
      
      // Create a placeholder for the model's response
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          fullResponse += c.text;
          // Update the last message with the accumulated text
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = fullResponse;
            return newMessages;
          });
        }
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => [...prev, { role: 'model', text: "We apologize, but we're having trouble connecting right now. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-brand-primary text-white p-4 rounded-full shadow-xl hover:bg-brand-accent hover:shadow-2xl transition-all transform hover:-translate-y-1 animate-fade-in-up"
        aria-label="Open Chat Assistant"
      >
        <MessageCircle size={28} />
      </button>
    );
  }

  return (
    <div 
      className={`fixed z-50 transition-all duration-300 ease-in-out bg-white shadow-2xl rounded-2xl overflow-hidden border border-slate-200 flex flex-col font-sans
        ${isMinimized 
          ? 'bottom-6 right-6 w-72 h-16' 
          : 'bottom-6 right-6 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh]'
        }`}
    >
      {/* Header */}
      <div className="bg-slate-900 px-4 py-3 flex justify-between items-center text-white shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center shadow-lg">
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-serif tracking-wide">Builder Assistant</h3>
            <span className="text-[10px] text-slate-400 block leading-none mt-0.5">Zuriel AI Strategy</span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setIsMinimized(!isMinimized)} 
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            {isMinimized ? <MessageCircle size={18} /> : <Minimize size={18} />}
          </button>
          <button 
            onClick={() => setIsOpen(false)} 
            className="text-slate-400 hover:text-white transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Chat Body */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 bg-slate-50 space-y-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm
                    ${msg.role === 'user' 
                      ? 'bg-gradient-to-br from-brand-primary to-brand-accent text-white rounded-tr-sm' 
                      : 'bg-white text-slate-700 border border-slate-100 rounded-tl-sm'
                    }`}
                >
                  {/* Markdown-ish formatting for line breaks */}
                  {msg.text.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < msg.text.split('\n').length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-sm shadow-sm flex items-center space-x-2">
                   <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                   <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                   <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-100 shrink-0">
            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe what you want to build..."
                rows={1}
                className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-primary/50 focus:border-brand-primary resize-none text-slate-700 placeholder:text-slate-400 text-sm"
                style={{ minHeight: '48px', maxHeight: '100px' }}
              />
              <button
                onClick={handleSendMessage}
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-primary text-white rounded-lg hover:bg-brand-accent disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <Send size={16} />
              </button>
            </div>
            <div className="text-center mt-2">
               <p className="text-[10px] text-slate-400">Zuriel AI Assistant (Beta). Verify important info.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatWidget;