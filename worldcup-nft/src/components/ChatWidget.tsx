'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type ChatMode = 'daily' | 'analysis';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<ChatMode>('daily');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const payload = {
      messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
      mode,
    };

    // Retry up to 3 times with increasing timeout
    let lastError = '';
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 30000); // 30s timeout

        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        clearTimeout(timeout);

        if (!res.ok) {
          lastError = `HTTP ${res.status}`;
          continue;
        }

        const data = await res.json();
        setMessages((prev) => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: data.reply || '暂时无法回答，请稍后再试。',
        }]);
        setLoading(false);
        return;
      } catch (e) {
        lastError = e instanceof Error ? e.message : 'unknown';
        if (attempt < 2) await new Promise(r => setTimeout(r, 1000));
      }
    }

    // All retries failed
    setMessages((prev) => [...prev, {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: `连接超时，请稍后重试。(${lastError})`,
    }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full bg-gradient-to-br from-gold to-gold-dark shadow-lg shadow-gold/20 flex items-center justify-center hover:scale-105 transition-transform"
        aria-label="Help"
      >
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-bg-primary">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-bg-primary">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        )}
      </button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-[90] w-[380px] max-w-[calc(100vw-48px)] h-[520px] max-h-[70vh] rounded-2xl border border-white/[0.08] bg-bg-deep/95 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-3 border-b border-white/[0.06]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-gold">P</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Polywin Assistant</p>
                  </div>
                </div>
              </div>
              {/* Mode Toggle */}
              <div className="flex rounded-lg overflow-hidden border border-white/[0.06]">
                <button
                  onClick={() => setMode('daily')}
                  className={`flex-1 py-1.5 text-[11px] font-medium transition-colors ${
                    mode === 'daily' ? 'bg-gold/10 text-gold' : 'text-white/40 hover:text-white/60 bg-bg-card'
                  }`}
                >
                  日常问答
                </button>
                <button
                  onClick={() => setMode('analysis')}
                  className={`flex-1 py-1.5 text-[11px] font-medium transition-colors ${
                    mode === 'analysis' ? 'bg-purple-500/10 text-purple-400' : 'text-white/40 hover:text-white/60 bg-bg-card'
                  }`}
                >
                  投资分析
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-[11px] text-white/30 mb-3">
                    {mode === 'daily' ? '问我任何关于平台规则的问题' : '深度分析模式，适合投资决策'}
                  </p>
                  <div className="space-y-2">
                    {(mode === 'daily'
                      ? ['新手第一步该做什么？', '怎么玩收益最高？', '卖出要扣多少钱？']
                      : ['冠军池现在有多少钱？', '哪种策略更适合我？', '熔断了怎么办？']
                    ).map((q) => (
                      <button
                        key={q}
                        onClick={() => setInput(q)}
                        className="block w-full text-left px-3 py-2 rounded-lg border border-white/[0.06] text-xs text-white/50 hover:text-gold hover:border-gold/20 transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-gold/10 border border-gold/20 text-white/80'
                      : 'bg-white/[0.04] border border-white/[0.06] text-white/60'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span className="text-[10px] text-white/20">
                        {mode === 'analysis' ? '深度分析中...' : '思考中...'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/[0.06]">
              <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={mode === 'daily' ? '输入你的问题...' : '输入投资相关问题...'}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-xs text-white/80 placeholder-white/20 outline-none focus:border-gold/30 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  className="px-4 py-2.5 rounded-xl bg-gold/10 border border-gold/30 text-xs font-medium text-gold hover:bg-gold/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  Send
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
