import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, X, Bot, User } from 'lucide-react';
import { sendMessage } from '../../services/geminiService';
import { ChatMessage } from '../../types';

interface ChatbotPanelProps {
  portal: 'donor' | 'admin' | 'public';
}

export default function ChatbotPanel({ portal }: ChatbotPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: `Namaste! I am your Samvedana assistant. How can I help you in the ${portal} portal today?` }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const response = await sendMessage(portal, messages, userMsg);
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Trigger is already in Shell, but we can manage local state here or use a context */}
      {/* For this prototype, I'll put a local trigger for easier testing if needed, or link to button in Shell */}
      
      <div className="fixed bottom-24 right-6 z-50">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="bg-brand-primary text-white p-3 rounded-full shadow-lg hover:scale-105 transition-transform"
        >
          {isOpen ? <X /> : <Bot />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-40 right-6 w-96 max-w-[90vw] h-[500px] bg-[#0A0D0C]/90 backdrop-blur-3xl rounded-3xl shadow-2xl border border-white/10 flex flex-col overflow-hidden z-[60]"
          >
            <div className="p-5 immersive-gradient text-white flex justify-between items-center bg-black/40">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Bot className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="space-y-0.5">
                  <span className="font-serif italic text-sm tracking-wide">Assistant Resonance</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[8px] uppercase tracking-widest opacity-60">Connected</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform duration-300"><X className="w-4 h-4 opacity-70 hover:opacity-100" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-emerald-600 text-white rounded-tr-none shadow-lg shadow-emerald-900/40 font-medium' 
                      : 'bg-white/5 text-emerald-100 rounded-tl-none border border-white/5 font-light italic'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none animate-pulse border border-white/5">
                    <span className="flex gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-5 border-t border-white/5 bg-black/40">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Inquire with empathy..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-gray-600 outline-none focus:border-emerald-500/30 transition-all font-light"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 text-emerald-400 p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
