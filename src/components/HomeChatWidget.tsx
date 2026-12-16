import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, ArrowUpRight } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  action?: { label: string; to: string };
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'bot',
    text: 'Hi! Welcome to Tecnoglance. Ask us about Geospatial, LiDAR, Survey, BIM, AI Annotation, or Software services.',
  },
];

const QUICK_PROMPTS: {
  label: string;
  reply: string;
  action: { label: string; to: string };
}[] = [
  {
    label: 'Explore Services',
    reply:
      'We offer 11 specialized services across Data & AI, Geospatial & Engineering, Survey, BIM, and Business Software.',
    action: { label: 'View Service Directory', to: '/services' },
  },
  {
    label: 'LiDAR & Field Survey',
    reply:
      'Our Survey team handles LiDAR Survey, DGPS Survey, and Drone Survey for corridors, land records, and solar sites.',
    action: { label: 'Explore Survey Services', to: '/services/survey' },
  },
  {
    label: 'Request a Quote',
    reply:
      'Share your project scope with our Bhubaneswar team or reach us directly at +91 97772 13043 / info@tecnoglance.com.',
    action: { label: 'Go to Contact Page', to: '/contact' },
  },
];

export const HomeChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const handleQuickPrompt = (prompt: (typeof QUICK_PROMPTS)[number]) => {
    setPinnedOpen(true);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: prompt.label },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: prompt.reply,
        action: prompt.action,
      },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setPinnedOpen(true);
    setInput('');
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: 'Thanks for reaching out! Our engineering team in Bhubaneswar can help with this. You can submit full details on our Contact page or call +91 97772 13043.',
        action: { label: 'Open Contact Form', to: '/contact' },
      },
    ]);
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex flex-col items-end"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        if (!pinnedOpen) setOpen(false);
      }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mb-2.5 w-[300px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-[8px] border border-[#CBD5E1] bg-white shadow-[0_20px_44px_-12px_rgba(29,57,75,0.24)]"
          >
            {/* Header */}
            <div className="rail-steel-depth flex items-center justify-between px-3.5 py-2.5 text-white">
              <div>
                <div className="font-display text-xs font-bold">Tecnoglance Desk</div>
                <div className="font-mono text-[10px] text-slate-200">
                  Bhubaneswar · Online
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPinnedOpen(false);
                  setOpen(false);
                }}
                aria-label="Close chat"
                className="rounded p-1 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-52 space-y-2.5 overflow-y-auto bg-[#F8FAFC] p-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-[6px] px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#366684] text-white'
                        : 'border border-[#E2E8F0] bg-white text-[#1D394B]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.action && (
                      <Link
                        to={msg.action.to}
                        className="mt-2 inline-flex items-center gap-1 font-semibold text-[#DB8D53] hover:underline"
                      >
                        <span>{msg.action.label}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick Prompt Chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q.label}
                    type="button"
                    onClick={() => handleQuickPrompt(q)}
                    className="rounded-[4px] border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#366684] transition-colors hover:border-[#DB8D53] hover:text-[#DB8D53]"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-[#E2E8F0] bg-white p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={() => setPinnedOpen(true)}
                placeholder="Ask about a service or project..."
                className="flex-1 bg-transparent px-2 py-1.5 text-xs text-[#1D394B] placeholder:text-[#94A3B8] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#DB8D53] text-white transition-colors hover:bg-[#C57840]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Floating Hover / Click Trigger Pill (no blinking dot) */}
      <button
        type="button"
        onClick={() => {
          const next = !open;
          setOpen(next);
          setPinnedOpen(next);
        }}
        className="flex items-center gap-2 rounded-full bg-[#366684] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#DB8D53]"
        aria-label="Open chat assistant"
      >
        <MessageSquare className="h-3.5 w-3.5" />
        <span>Chat</span>
      </button>
    </div>
  );
};
