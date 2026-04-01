import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageSquare, ShieldAlert, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { generateContent, SYSTEM_PROMPTS, MODELS } from '@/src/lib/gemini';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function ChatInterface({ mode = 'chat' }: { mode?: 'chat' | 'debate' }) {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: mode === 'debate' 
        ? "Chào bạn! Tôi là người phản biện của bạn hôm nay. Hãy đưa ra một quan điểm về Kinh tế Chính trị Mác-Lênin mà bạn muốn bảo vệ." 
        : "Chào bạn! Tôi là AI Tutor của bạn. Bạn cần giải thích khái niệm nào hôm nay?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const systemPrompt = mode === 'debate' ? SYSTEM_PROMPTS.DEBATE : SYSTEM_PROMPTS.EXPLAINER;
      const response = await generateContent(userMsg, systemPrompt, mode === 'debate' ? MODELS.PRO : MODELS.FLASH);
      setMessages(prev => [...prev, { role: 'assistant', content: response || "Xin lỗi, tôi gặp chút trục trặc." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Đã có lỗi xảy ra khi kết nối với AI." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200 overflow-hidden shadow-xl">
      <div className="p-4 border-bottom border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {mode === 'debate' ? <ShieldAlert className="w-5 h-5 text-orange-500" /> : <Bot className="w-5 h-5 text-blue-500" />}
          <h3 className="font-semibold text-slate-700">
            {mode === 'debate' ? 'Chế độ Tranh biện' : 'AI Tutor Giải đáp'}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Online</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex gap-3 max-w-[85%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                msg.role === 'user' ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-600"
              )}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={cn(
                "p-3 rounded-2xl text-sm shadow-sm",
                msg.role === 'user' 
                  ? "bg-blue-600 text-white rounded-tr-none" 
                  : "bg-white border border-slate-100 text-slate-800 rounded-tl-none"
              )}>
                <div className="prose prose-sm max-w-none prose-slate">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex gap-3 mr-auto">
            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-blue-500 animate-bounce" />
            </div>
            <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none shadow-sm">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-100">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={mode === 'debate' ? "Nhập quan điểm của bạn..." : "Hỏi AI bất cứ điều gì..."}
            className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="mt-2 text-[10px] text-center text-slate-400 uppercase tracking-widest font-medium">
          Powered by Gemini 3.1 Pro & Flash
        </p>
      </div>
    </div>
  );
}
