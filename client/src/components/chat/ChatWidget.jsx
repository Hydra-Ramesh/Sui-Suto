import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { MessageCircle, X, Send, Sparkles, Bot, Mic, MicOff, Lightbulb, Trash2 } from 'lucide-react';
import axios from 'axios';

const api = axios.create({ baseURL: '/api', withCredentials: true });

export default function ChatWidget() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: t('chat.welcome') },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [recording, setRecording] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bottomRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const suggestions = [
    'What services do you offer?',
    'How do I take measurements?',
    'What are the prices for bridal blouses?',
    'How can I track my order?',
    'Recommend designs for a party',
  ];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    const userMsg = { role: 'user', content: msg };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setShowSuggestions(false);
    try {
      const res = await api.post('/api/ai/chat', {
        message: msg,
        history: messages.slice(-8),
        session_id: sessionId,
      });
      setMessages((prev) => [...prev, { role: 'assistant', content: res.data.response }]);
      if (res.data.session_id) setSessionId(res.data.session_id);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, I am unable to connect right now. Please try again later.' }]);
    }
    setLoading(false);
  };

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: t('chat.welcome') }]);
    setShowSuggestions(true);
    if (sessionId) {
      api.post('/api/ai/chat/clear', null, { params: { session_id: sessionId } }).catch(() => {});
    }
    setSessionId(null);
  };

  // Voice recording
  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        stream.getTracks().forEach((t) => t.stop());

        // Transcribe
        const formData = new FormData();
        formData.append('audio', blob, 'recording.webm');
        formData.append('language', 'auto');

        try {
          setLoading(true);
          const res = await api.post('/api/ai/transcribe', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
          if (res.data.text) {
            setInput(res.data.text);
          }
        } catch {
          // Silently fail
        }
        setLoading(false);
      };

      mediaRecorder.start();
      setRecording(true);
    } catch {
      console.error('Microphone access denied');
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  }, [recording]);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-maroon to-gold shadow-lg shadow-maroon/30 flex items-center justify-center text-white hover:scale-110 transition-transform ${open ? 'hidden' : ''}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ y: { duration: 2, repeat: Infinity } }}
      >
        <MessageCircle size={24} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-4 right-4 left-4 z-50 h-[min(540px,calc(100vh-2rem))] rounded-lg shadow-2xl flex flex-col overflow-hidden border sm:left-auto sm:bottom-6 sm:right-6 sm:w-[380px]"
            style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-color)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-maroon to-maroon-light text-white">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-gold" />
                <div>
                  <h3 className="text-sm font-semibold">{t('chat.title')}</h3>
                  <span className="text-[10px] text-white/60">RAG-Powered • Online</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={clearChat} className="p-1.5 rounded-full hover:bg-white/10 transition-colors" title="Clear chat">
                  <Trash2 size={14} />
                </button>
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-full hover:bg-white/10 transition-colors">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-maroon to-gold flex items-center justify-center flex-shrink-0">
                      <Bot size={14} className="text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-maroon to-maroon-light text-white rounded-br-md'
                        : 'rounded-bl-md'
                    }`}
                    style={msg.role !== 'user' ? { backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)' } : {}}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {/* Quick Suggestions */}
              {showSuggestions && messages.length <= 1 && (
                <div className="space-y-1.5 mt-2">
                  <p className="text-[10px] font-medium flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Lightbulb size={10} /> Quick questions
                  </p>
                  {suggestions.map((s, i) => (
                    <button key={i} onClick={() => sendMessage(s)}
                      className="block w-full text-left px-3 py-1.5 rounded-lg border text-xs hover:bg-maroon/5 transition-all"
                      style={{ borderColor: 'var(--border-color)', color: 'var(--text-secondary)' }}>
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-maroon to-gold flex items-center justify-center">
                    <Bot size={14} className="text-white" />
                  </div>
                  <div className="px-4 py-2 rounded-2xl rounded-bl-md text-sm flex items-center gap-2"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>
                    <span className="inline-flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                    {t('chat.thinking')}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-3 border-t" style={{ borderColor: 'var(--border-color)' }}>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder={t('chat.placeholder')}
                  className="flex-1 px-3 py-2 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-gold/30"
                  style={{ backgroundColor: 'var(--bg-tertiary)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                />
                {/* Voice button */}
                <button
                  onMouseDown={startRecording}
                  onMouseUp={stopRecording}
                  onTouchStart={startRecording}
                  onTouchEnd={stopRecording}
                  className={`p-2.5 rounded-xl border transition-all ${
                    recording ? 'bg-red-500 border-red-500 text-white animate-pulse' : 'hover:bg-maroon/10'
                  }`}
                  style={!recording ? { borderColor: 'var(--border-color)', color: 'var(--text-muted)' } : {}}
                  title="Hold to speak"
                >
                  {recording ? <MicOff size={16} /> : <Mic size={16} />}
                </button>
                {/* Send button */}
                <button
                  onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-maroon to-gold text-white hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-[9px] text-center mt-1.5" style={{ color: 'var(--text-muted)' }}>
                Powered by Groq AI - hold the mic button to speak
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
