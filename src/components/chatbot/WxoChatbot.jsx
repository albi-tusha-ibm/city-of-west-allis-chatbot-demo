import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  X,
  Minimize2,
  Maximize2,
  Bot,
  User,
  ExternalLink,
  ChevronRight,
  RotateCcw,
  Zap,
  HelpCircle,
  ArrowUpRight,
  Info,
  CheckCircle2,
  Volume2
} from 'lucide-react';
import { queryWxoKnowledge, wxoQuickPrompts, wxoSkills } from '../../data/wxoKnowledgeBase';
import WxoMessageCard from './WxoMessageCard';

export default function WxoChatbot({
  isOpen,
  setIsOpen,
  externalQuery,
  onNavigate,
  onOpenTechSpecs
}) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'wxo',
      text: "Hello! I am the **City of West Allis AI Navigator**, powered by **IBM watsonx Orchestrate (WXO)**.\n\nI can help you locate city services, apply for permits, check garbage & recycling days, pay utility bills, or report a problem. What are you looking for today?",
      skillUsed: "Municipal Deep Navigator",
      skillBadge: "WXO Core",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestions: [
        "When is garbage & recycling pickup?",
        "Do I need a permit for a fence?",
        "How do I get an overnight parking pass?",
        "Pay my water utility bill"
      ]
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle external query triggers (from header search, alert banner, presentation buttons)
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

    // Simulate WXO Agent execution & NLP resolution
    setTimeout(() => {
      const response = queryWxoKnowledge(userText);
      const botMessage = {
        id: Date.now() + 1,
        sender: 'wxo',
        text: response.text,
        skillUsed: response.skillUsed,
        cardType: response.cardType,
        data: response.data,
        navigation: response.navigation,
        suggestions: response.suggestions,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 700);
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
        text: "Conversation reset. How can I help you navigate the City of West Allis portal?",
        skillUsed: "Municipal Deep Navigator",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestions: wxoQuickPrompts.slice(0, 4)
      }
    ]);
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center space-x-2 px-4 py-3 sm:px-5 sm:py-3.5 bg-gradient-to-r from-wxo-blue to-wxo-darkblue hover:from-blue-600 hover:to-blue-800 text-white rounded-full shadow-2xl hover:shadow-wxo transition-all transform hover:scale-105 border-2 border-wxo-cyan/60 animate-bounce-soft"
          aria-label="Open West Allis AI Navigator"
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-slate-900 animate-ping"></span>
          </div>
          <div className="text-left font-sans">
            <span className="block text-xs font-black tracking-wider uppercase text-amber-300">
              City AI Navigator
            </span>
            <span className="block text-xs font-medium text-slate-100 opacity-90">
              watsonx Orchestrate
            </span>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col bg-slate-950 text-slate-100 rounded-2xl shadow-2xl border-2 border-wxo-blue/70 transition-all duration-300 overflow-hidden ${
        minimized ? 'w-80 h-14' : 'w-[95vw] sm:w-[420px] lg:w-[460px] h-[640px] max-h-[88vh]'
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-wxo-carbon via-slate-900 to-wxo-darkbg border-b border-slate-800 px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-wxo-blue/20 text-wxo-cyan border border-wxo-blue/40 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold text-white tracking-tight font-sans">
                West Allis AI Navigator
              </h3>
              <span className="bg-wxo-blue/30 text-wxo-cyan border border-wxo-blue/50 text-[10px] font-mono font-bold px-1.5 py-0.2 rounded">
                WXO Active
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-mono">
              IBM watsonx Orchestrate v2.6
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 text-slate-400">
          <button
            onClick={onOpenTechSpecs}
            className="p-1.5 hover:text-wxo-cyan hover:bg-slate-800 rounded transition-colors"
            title="Inspect Watsonx Orchestrate Agent Spec & YAML"
          >
            <Zap className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetChat}
            className="p-1.5 hover:text-white hover:bg-slate-800 rounded transition-colors"
            title="Reset Conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMinimized(!minimized)}
            className="p-1.5 hover:text-white hover:bg-slate-800 rounded transition-colors"
            title={minimized ? "Expand" : "Minimize"}
          >
            {minimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:text-white hover:bg-slate-800 rounded transition-colors"
            title="Close Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Active Skills Info Bar */}
          <div className="bg-slate-900/90 border-b border-slate-800/80 px-3.5 py-1.5 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>6 WXO Municipal Skills Loaded</span>
            </span>
            <span className="text-slate-500">Orchestration Ready</span>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm bg-slate-950/90">
            {messages.map((msg) => {
              const isWxo = msg.sender === 'wxo';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start space-x-2.5 ${isWxo ? 'justify-start' : 'justify-end'}`}
                >
                  {isWxo && (
                    <div className="w-7 h-7 rounded-lg bg-wxo-blue text-white flex items-center justify-center flex-shrink-0 text-xs font-bold shadow-sm mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[85%] space-y-1 ${isWxo ? 'text-left' : 'text-right'}`}>
                    
                    {/* WXO Skill Tag */}
                    {isWxo && msg.skillUsed && (
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-mono mb-1">
                        <span className="bg-slate-800 text-wxo-cyan px-1.5 py-0.5 rounded border border-slate-700">
                          ⚡ {msg.skillUsed}
                        </span>
                        <span>{msg.timestamp}</span>
                        <button
                          onClick={() => handleSpeak(msg.id, msg.text)}
                          className={`hover:text-white transition-colors ${speakingId === msg.id ? 'text-amber-400' : ''}`}
                          title="Read out loud"
                        >
                          <Volume2 className="w-3.5 h-3.5 inline" />
                        </button>
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isWxo
                          ? 'bg-slate-900 text-slate-100 border border-slate-800 rounded-tl-sm shadow-md'
                          : 'bg-wxo-blue text-white rounded-tr-sm shadow-md'
                      }`}
                    >
                      <div className="whitespace-pre-line prose-invert">
                        {msg.text.split('\n').map((line, idx) => {
                          if (line.startsWith('**') && line.endsWith('**')) {
                            return <p key={idx} className="font-bold text-white my-1">{line.replace(/\*\*/g, '')}</p>;
                          }
                          if (line.startsWith('• ') || line.startsWith('- ')) {
                            return <p key={idx} className="pl-2 my-0.5 text-slate-200">{line}</p>;
                          }
                          return <p key={idx} className="my-1">{line.replace(/\*\*/g, '')}</p>;
                        })}
                      </div>

                      {/* Interactive Rich Card */}
                      {isWxo && msg.cardType && (
                        <WxoMessageCard
                          cardType={msg.cardType}
                          data={msg.data}
                          onNavigate={(page, anchor) => {
                            onNavigate(page, anchor);
                          }}
                        />
                      )}

                      {/* Direct Page Navigation CTA Button */}
                      {isWxo && msg.navigation && (
                        <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between">
                          <button
                            onClick={() => onNavigate(msg.navigation.page, msg.navigation.anchor)}
                            className="px-3 py-1.5 bg-gradient-to-r from-stallis-gold to-amber-500 hover:from-amber-400 hover:to-stallis-gold text-stallis-navy font-bold rounded-lg text-xs flex items-center space-x-1.5 shadow-sm transition-all transform hover:scale-[1.02]"
                          >
                            <span>{msg.navigation.title}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Suggested Follow-up Prompts */}
                    {isWxo && msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-1.5">
                        {msg.suggestions.map((sug, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => handleUserSubmit(sug)}
                            className="text-[11px] bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white px-2.5 py-1 rounded-full border border-slate-800 hover:border-wxo-blue/60 transition-colors text-left"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}

                  </div>

                  {!isWxo && (
                    <div className="w-7 h-7 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center space-x-2 text-slate-400 text-xs">
                <div className="w-6 h-6 rounded-lg bg-wxo-blue/30 text-wxo-cyan flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 animate-spin" />
                </div>
                <div className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-2xl rounded-tl-sm flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 bg-wxo-cyan rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-wxo-cyan rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-wxo-cyan rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  <span className="text-[11px] text-slate-400 font-mono ml-1">WXO reasoning...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Carousel */}
          <div className="bg-slate-900/90 border-t border-slate-800/80 px-3 py-2 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center space-x-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-500 font-mono mr-1">
              Frequent:
            </span>
            {wxoQuickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleUserSubmit(p)}
                className="inline-block text-[11px] bg-slate-800/90 hover:bg-slate-700 text-slate-300 hover:text-white px-2.5 py-1 rounded-md border border-slate-700/60 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <div className="p-3 bg-slate-900 border-t border-slate-800">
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
                placeholder="Ask about permits, garbage day, water bills, parking..."
                className="w-full bg-slate-950 border border-slate-700 focus:border-wxo-blue rounded-xl pl-3.5 pr-12 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-wxo-blue transition-all"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="absolute right-1.5 p-2 bg-wxo-blue hover:bg-blue-600 disabled:opacity-40 text-white rounded-lg transition-colors flex items-center justify-center"
                aria-label="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2 px-1">
              <span>IBM watsonx Orchestrate • City of West Allis</span>
              <span>Official 2026 Portal</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
