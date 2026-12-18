import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  X,
  Minimize2,
  Maximize2,
  Expand,
  Shrink,
  MessageSquare,
  RotateCcw,
  Volume2,
  ArrowRight
} from 'lucide-react';
import { queryWxoKnowledge, wxoQuickPrompts } from '../../data/wxoKnowledgeBase';
import WxoMessageCard from './WxoMessageCard';

export default function WxoChatbot({
  isOpen,
  setIsOpen,
  externalQuery,
  onNavigate
}) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'wxo',
      text: "Hi! How can I help you today?\n\nYou can ask me about permits, garbage and recycling schedules, paying bills, parking rules, or finding city departments.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        "When is garbage & recycling pickup?",
        "Do I need a permit for a fence?",
        "Pay my water utility bill",
        "Overnight parking rules"
      ]
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [enlarged, setEnlarged] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (externalQuery && externalQuery.trim()) {
      handleUserSubmit(externalQuery);
    }
  }, [externalQuery]);

  const handleUserSubmit = (userText) => {
    if (!userText || !userText.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const response = queryWxoKnowledge(userText);
      const botMessage = {
        id: Date.now() + 1,
        sender: 'wxo',
        text: response.text,
        cardType: response.cardType,
        data: response.data,
        navigation: response.navigation,
        suggestions: response.suggestions,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 600);
  };

  const handleSpeak = (msgId, text) => {
    if ('speechSynthesis' in window) {
      if (speakingId === msgId) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[*#•📍🕒🪪♻️💵💧🏠🚗🐕]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.05;
      utterance.onend = () => setSpeakingId(null);
      utterance.onerror = () => setSpeakingId(null);
      setSpeakingId(msgId);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: 'wxo',
        text: "Hi! How can I help you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: wxoQuickPrompts.slice(0, 4)
      }
    ]);
  };

  // Eye-Catching, High-Contrast Floating Chat Trigger (Bottom Right)
  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center space-x-3 px-5 py-3.5 bg-gradient-to-r from-[#0f62fe] via-[#0043ce] to-[#002d9c] hover:from-[#0043ce] hover:to-[#001d6c] text-white rounded-full shadow-2xl hover:shadow-[0_10px_30px_rgba(15,98,254,0.45)] border-2 border-white/30 transition-all duration-300 transform hover:-translate-y-0.5 font-sans"
          aria-label="Open City AI Assistant"
        >
          {/* Pulsing Status Dot */}
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#11ebd5]"></span>
          </span>

          <div className="flex items-center space-x-1.5">
            <MessageSquare className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
            <span className="text-xs sm:text-sm font-bold tracking-tight">
              Ask West Allis AI
            </span>
          </div>

          <span className="hidden sm:inline-block bg-white/20 text-white text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full border border-white/25">
            watsonx
          </span>
        </button>
      </div>
    );
  }

  // Modern High-Contrast IBM watsonx Carbon Interface
  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col bg-white text-slate-800 rounded-2xl shadow-[0_20px_50px_rgba(15,98,254,0.25)] border-2 border-[#0f62fe]/30 font-sans transition-all duration-200 overflow-hidden ${
        minimized
          ? 'w-[94vw] sm:w-96 h-auto'
          : enlarged
            ? 'w-[96vw] sm:w-[720px] lg:w-[860px] max-w-[96vw] h-[85vh]'
            : 'w-[94vw] sm:w-[420px] h-[600px] max-h-[85vh]'
      }`}
    >
      {/* High-Contrast watsonx Carbon Header */}
      <div className="bg-gradient-to-r from-[#0f62fe] via-[#0043ce] to-[#002d9c] text-white px-4 py-3.5 flex items-center justify-between flex-shrink-0 shadow-md">
        <div className="flex items-center space-x-3 min-w-0">
          <div className="w-8 h-8 flex-shrink-0 rounded-xl bg-white/15 border border-white/30 text-white flex items-center justify-center text-sm font-bold shadow-inner">
            <MessageSquare className="w-4 h-4 text-cyan-200" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-1.5">
              <h3 className="text-xs sm:text-sm font-extrabold tracking-tight text-white leading-tight whitespace-nowrap">
                City of West Allis AI
              </h3>
              <span className="bg-[#11ebd5] text-[#002d9c] text-[9px] font-black uppercase px-1.5 py-0.5 rounded font-mono leading-none flex-shrink-0">
                watsonx
              </span>
            </div>
            <span className="text-[10px] text-blue-100 block leading-tight mt-0.5">
              Powered by watsonx Orchestrate
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-1 text-blue-100 flex-shrink-0 ml-2">
          <button
            onClick={handleResetChat}
            className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Reset conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          {!minimized && (
            <button
              onClick={() => setEnlarged(!enlarged)}
              className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              title={enlarged ? "Restore size" : "Enlarge"}
            >
              {enlarged ? <Shrink className="w-3.5 h-3.5" /> : <Expand className="w-3.5 h-3.5" />}
            </button>
          )}
          <button
            onClick={() => setMinimized(!minimized)}
            className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title={minimized ? "Expand" : "Minimize"}
          >
            {minimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            title="Close Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Messages Container */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 text-xs bg-[#f4f7fa]">
            {messages.map((msg) => {
              const isWxo = msg.sender === 'wxo';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isWxo ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`p-3.5 leading-relaxed max-w-[88%] ${
                      isWxo
                        ? 'bg-white text-slate-900 border border-slate-200 border-l-4 border-l-[#0f62fe] rounded-2xl rounded-tl-sm shadow-sm'
                        : 'bg-[#0f62fe] text-white rounded-2xl rounded-tr-sm shadow-md'
                    }`}
                  >
                    <div className="whitespace-pre-line text-[12px] sm:text-[13px]">
                      {msg.text.split('\n').map((line, idx) => {
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return <p key={idx} className="font-bold text-slate-900 my-1">{line.replace(/\*\*/g, '')}</p>;
                        }
                        if (line.startsWith('• ') || line.startsWith('- ')) {
                          return <p key={idx} className="pl-2 my-0.5">{line}</p>;
                        }
                        return <p key={idx} className="my-0.5">{line.replace(/\*\*/g, '')}</p>;
                      })}
                    </div>

                    {/* Interactive Action Card */}
                    {isWxo && msg.cardType && (
                      <WxoMessageCard
                        cardType={msg.cardType}
                        data={msg.data}
                        onNavigate={(page, anchor) => {
                          onNavigate(page, anchor);
                        }}
                      />
                    )}

                    {/* Navigation Direct Link */}
                    {isWxo && msg.navigation && (
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                        <button
                          onClick={() => onNavigate(msg.navigation.page, msg.navigation.anchor)}
                          className="px-3 py-1.5 bg-[#0f62fe] hover:bg-[#0043ce] text-white font-bold rounded-lg text-[11px] flex items-center space-x-1.5 shadow-sm transition-colors"
                        >
                          <span>{msg.navigation.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-1 px-1">
                    <span>{msg.timestamp}</span>
                    {isWxo && (
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text)}
                        className={`hover:text-[#0f62fe] ${speakingId === msg.id ? 'text-[#0f62fe] font-bold' : ''}`}
                        title="Read aloud"
                      >
                        <Volume2 className="w-3 h-3 inline" />
                      </button>
                    )}
                  </div>

                  {/* Suggestion Chips */}
                  {isWxo && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="pt-1.5 flex flex-wrap gap-1.5 max-w-[92%]">
                      {msg.suggestions.map((sug, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleUserSubmit(sug)}
                          className="text-[11px] font-medium bg-white hover:bg-blue-50 text-[#0f62fe] hover:text-[#0043ce] border border-blue-200 hover:border-blue-400 px-2.5 py-1 rounded-full transition-all shadow-xs text-left"
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center space-x-1.5 text-slate-500 text-[11px] p-2.5 bg-white rounded-xl border border-slate-200 shadow-xs max-w-[130px]">
                <span className="w-2 h-2 bg-[#0f62fe] rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-[#0f62fe] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 bg-[#0f62fe] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-[10px] text-slate-500 ml-1 font-semibold">Searching...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Frequent Prompts Strip */}
          <div className="bg-white border-t border-slate-200 px-3 py-2 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center space-x-1.5 text-[11px]">
            <span className="text-[10px] font-bold text-[#0f62fe] uppercase tracking-wider">Quick:</span>
            {wxoQuickPrompts.slice(0, 4).map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleUserSubmit(p)}
                className="inline-block bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#0f62fe] border border-slate-200 hover:border-blue-300 px-2.5 py-0.5 rounded-full text-[11px] font-medium transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUserSubmit(inputQuery);
              }}
              className="relative flex items-center"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask about permits, garbage day, water bills..."
                className="w-full bg-[#f4f7fa] border border-slate-300 focus:border-[#0f62fe] rounded-xl pl-3.5 pr-11 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0f62fe]/20 transition-all"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="absolute right-1.5 p-2 bg-[#0f62fe] hover:bg-[#0043ce] disabled:bg-slate-200 text-white disabled:text-slate-400 rounded-lg transition-colors shadow-xs"
                aria-label="Send"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
