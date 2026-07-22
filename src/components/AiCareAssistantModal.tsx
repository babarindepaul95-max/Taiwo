import React, { useState } from 'react';
import { 
  X, 
  Bot, 
  Send, 
  Sparkles, 
  User, 
  RefreshCw, 
  AlertCircle, 
  Phone, 
  ShieldCheck, 
  BookOpen, 
  Stethoscope, 
  Heart 
} from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

interface AiCareAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (initialCategory?: string) => void;
}

interface Message {
  sender: 'user' | 'assistant';
  text: string;
  time: string;
}

export const AiCareAssistantModal: React.FC<AiCareAssistantModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: "Hello! I am Healthopedia's AI Healthcare Assistant. How can I help you today? You can ask me about home caregiving for elderly relatives in Akure, our Caregiving Academy courses, or mobile lab and dental services.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    "How do I care for my elderly mother with hypertension in Akure?",
    "What subjects and certifications are offered in the Caregiving Academy?",
    "How can I arrange a mobile blood test at my house in Akure?",
    "What is included in the 24/7 Nursing Care Home stay?"
  ];

  const handleSend = async (textToSend?: string) => {
    const promptText = textToSend || input.trim();
    if (!promptText || loading) return;

    const userMsg: Message = {
      sender: 'user',
      text: promptText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/care-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText })
      });

      const data = await res.json();
      const replyText = data.reply || data.fallbackReply || "Thank you for reaching out. Please call our Akure care desk for direct assistance.";

      const assistantMsg: Message = {
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error("AI Assistant Error:", err);
      const errorMsg: Message = {
        sender: 'assistant',
        text: "I'm having a brief connection delay. For urgent caregiving or health inquiries in Akure, please call us directly at " + COMPANY_INFO.primaryPhone,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl h-[85vh] max-h-[700px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200 text-slate-100">
        
        {/* Header */}
        <div className="bg-slate-950 p-4 sm:p-5 text-white flex items-center justify-between shrink-0 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 flex items-center justify-center border border-emerald-700/60">
              <Bot className="w-6 h-6 text-cyan-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base sm:text-lg text-white">Healthopedia AI Assistant</h3>
                <span className="text-[10px] font-bold bg-cyan-400 text-slate-950 px-2 py-0.5 rounded-full">
                  Gemini Powered
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Healthcare, Caregiving & Academy Advisory • Akure, Ondo State
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Disclaimer Bar */}
        <div className="bg-amber-950/70 border-b border-amber-800/60 px-4 py-2 text-[11px] text-amber-200 flex items-center justify-between shrink-0">
          <span className="flex items-center gap-1.5 font-medium">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>AI advisory tool. For acute emergency medical conditions in Akure, call emergency services immediately.</span>
          </span>
          <a
            href={`tel:${COMPANY_INFO.primaryPhone}`}
            className="hidden sm:flex items-center gap-1 font-bold text-amber-300 hover:underline shrink-0 ml-2"
          >
            <Phone className="w-3 h-3" />
            <span>{COMPANY_INFO.primaryPhone}</span>
          </a>
        </div>

        {/* Chat Messages List */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-950">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 max-w-[88%] ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-xs ${
                  msg.sender === 'user' ? 'bg-slate-700' : 'bg-emerald-600'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-cyan-200" />}
              </div>

              <div>
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-tr-xs'
                      : 'bg-slate-800 text-slate-200 border border-slate-700/80 shadow-xs rounded-tl-xs whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                </div>

                <p className={`text-[10px] text-slate-500 mt-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0">
                <Bot className="w-4 h-4 text-cyan-200 animate-spin" />
              </div>
              <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-xs border border-slate-700/80 text-xs text-slate-300 flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                <span>Healthopedia AI is generating care advice...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts Bar */}
        <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 overflow-x-auto shrink-0 flex items-center gap-2 scrollbar-none">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            Quick Prompts:
          </span>
          {quickPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 border border-slate-700 text-xs whitespace-nowrap transition-colors shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 sm:p-4 bg-slate-900 border-t border-slate-800 shrink-0 flex items-center gap-2">
          <input
            type="text"
            placeholder="Ask about elderly home care, caregiving academy, or mobile lab visits in Akure..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-hidden"
          />

          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold p-3 rounded-xl transition-all shadow-md disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Booking Trigger */}
        <div className="bg-emerald-950/80 border-t border-emerald-800/80 p-2.5 px-4 text-center flex items-center justify-between text-xs shrink-0">
          <span className="text-emerald-300 font-medium">Ready to schedule an in-person assessment in Akure?</span>
          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1 rounded-lg text-xs"
          >
            Book Appointment
          </button>
        </div>

      </div>
    </div>
  );
};
