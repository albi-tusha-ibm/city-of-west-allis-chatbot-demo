import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  X,
  Minimize2,
  Maximize2,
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

  // Discreet Floating Chat Button (Bottom Right)
  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center space-x-2 px-4 py-3 bg-westallis-teal hover:bg-westallis-darkteal text-white rounded-full shadow-lg hover:shadow-xl transition-all font-sans text-xs font-semibold"
          aria-label="Open City Assistant"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-[#21a179]"></div>
          <span>Need help? Chat with us</span>
        </button>
      </div>
    );
  }

  // Light-themed Clean IBM Carbon Interface
  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col bg-white text-slate-800 rounded-lg shadow-2xl border border-gray-300 font-sans transition-all duration-200 overflow-hidden ${
        minimized ? 'w-72 h-12' : 'w-[94vw] sm:w-[410px] h-[580px] max-h-[85vh]'
      }`}
    >
      {/* Carbon Header */}
      <div className="bg-[#161616] text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center space-x-2.5">
          <div className="w-6 h-6 rounded bg-carbon-blue text-white flex items-center justify-center text-xs font-bold">
            <MessageSquare className="w-3.5 h-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-bold tracking-tight text-white leading-tight">
              City of West Allis Assistant
            </h3>
            <span className="text-[10px] text-gray-400 block leading-none">
              Powered by watsonx Orchestrate
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-1 text-gray-400">
          <button
            onClick={handleResetChat}
            className="p-1 hover:text-white rounded"
            title="Reset conversation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setMinimized(!minimized)}
            className="p-1 hover:text-white rounded"
            title={minimized ? "Expand" : "Minimize"}
          >
            {minimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 hover:text-white rounded"
            title="Close Assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Messages Container */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 text-xs bg-[#f4f6f8]">
            {messages.map((msg) => {
              const isWxo = msg.sender === 'wxo';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isWxo ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`p-3 rounded-lg leading-relaxed max-w-[88%] ${
                      isWxo
                        ? 'bg-white text-slate-800 border border-gray-200 shadow-sm'
                        : 'bg-westallis-teal text-white shadow-sm'
                    }`}
                  >
                    <div className="whitespace-pre-line">
                      {msg.text.split('\n').map((line, idx) => {
                        if (line.startsWith('**') && line.endsWith('**')) {
                          return <p key={idx} className="font-bold text-slate-900 my-0.5">{line.replace(/\*\*/g, '')}</p>;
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
                      <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between">
                        <button
                          onClick={() => onNavigate(msg.navigation.page, msg.navigation.anchor)}
                          className="px-2.5 py-1 bg-westallis-teal hover:bg-westallis-darkteal text-white font-semibold rounded text-[11px] flex items-center space-x-1 transition-colors"
                        >
                          <span>{msg.navigation.title}</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2 text-[10px] text-gray-400 mt-1 px-1">
                    <span>{msg.timestamp}</span>
                    {isWxo && (
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text)}
                        className={`hover:text-slate-700 ${speakingId === msg.id ? 'text-westallis-teal font-bold' : ''}`}
                        title="Read aloud"
                      >
                        <Volume2 className="w-3 h-3 inline" />
                      </button>
                    )}
                  </div>

                  {/* Suggestion Chips */}
                  {isWxo && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="pt-1.5 flex flex-wrap gap-1 max-w-[90%]">
                      {msg.suggestions.map((sug, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleUserSubmit(sug)}
                          className="text-[11px] bg-white hover:bg-gray-100 text-westallis-teal border border-gray-300 px-2 py-0.5 rounded transition-colors text-left"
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
              <div className="flex items-center space-x-1.5 text-gray-500 text-[11px] p-2 bg-white rounded border border-gray-200 max-w-[120px]">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-[10px] text-gray-400 ml-1">Searching...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Frequent Prompts Strip */}
          <div className="bg-white border-t border-gray-200 px-2.5 py-1.5 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center space-x-1.5 text-[11px]">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Popular:</span>
            {wxoQuickPrompts.slice(0, 4).map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleUserSubmit(p)}
                className="inline-block bg-gray-100 hover:bg-gray-200 text-slate-700 px-2 py-0.5 rounded text-[11px] transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-2.5 bg-white border-t border-gray-200">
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
                className="w-full bg-[#f4f6f8] border border-gray-300 focus:border-westallis-teal rounded pl-3 pr-10 py-2 text-xs text-slate-800 placeholder-gray-400 focus:outline-none focus:bg-white"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="absolute right-1.5 p-1.5 text-westallis-teal hover:text-westallis-orange disabled:opacity-30"
                aria-label="Send"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
