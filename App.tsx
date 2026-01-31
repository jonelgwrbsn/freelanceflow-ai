
import React, { useState, useEffect, useRef } from 'react';
import { chatWithGemini } from './services/gemini';
import { Message, ChatSession } from './types';
import { Button } from './components/Button';
import { RateCalculator } from './components/RateCalculator';

const SUGGESTED_PROMPTS = [
  "How should I price my next web design project?",
  "Draft a response to a client who wants a discount.",
  "What clauses are essential in a freelance contract?",
  "How do I manage my taxes as a sole proprietor?",
  "Tips for cold pitching new potential clients."
];

const App: React.FC = () => {
  const [activeSession, setActiveSession] = useState<ChatSession>({
    id: 'default',
    title: 'New Chat',
    messages: [],
    updatedAt: Date.now()
  });
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTool, setShowTool] = useState<'none' | 'calculator'>('none');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [activeSession.messages]);

  const handleSendMessage = async (e?: React.FormEvent, customText?: string) => {
    e?.preventDefault();
    const text = customText || inputValue.trim();
    if (!text || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    };

    setInputValue('');
    setActiveSession(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      updatedAt: Date.now()
    }));
    setIsLoading(true);

    const aiResponse = await chatWithGemini(activeSession.messages, text);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponse,
      timestamp: Date.now()
    };

    setActiveSession(prev => ({
      ...prev,
      messages: [...prev.messages, assistantMessage],
      updatedAt: Date.now()
    }));
    setIsLoading(false);
  };

  const startNewChat = () => {
    setActiveSession({
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      updatedAt: Date.now()
    });
    setShowTool('none');
    setIsSidebarOpen(false);
  };

  return (
    <div className={`flex h-screen overflow-hidden ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      {/* Sidebar - Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} border-r transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200 hover-lift animate-pulse-slow">
                F
              </div>
              <h1 className={`text-xl font-bold tracking-tight ${isDarkMode ? 'text-slate-100' : 'text-slate-800'} gradient-text`}>FreelanceFlow</h1>
            </div>
            
            <Button onClick={startNewChat} className="w-full justify-start gap-2 mb-8 hover-lift shadow-md shadow-indigo-100">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Conversation
            </Button>

            <nav className="space-y-6">
              <div>
                <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-400'} uppercase tracking-widest mb-3 px-2`}>Essential Tools</p>
                <button 
                  onClick={() => { setShowTool('calculator'); setIsSidebarOpen(false); }}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-all flex items-center gap-3 hover-lift ${showTool === 'calculator' ? 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 shadow-md' : isDarkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  <svg className="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">Rate Calculator</span>
                </button>
              </div>

              <div>
                <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-400'} uppercase tracking-widest mb-3 px-2`}>History</p>
                <div className="space-y-1">
                  <div className={`px-3 py-2 text-sm ${isDarkMode ? 'text-slate-500' : 'text-slate-400'} italic`}>No recent chats</div>
                </div>
              </div>
            </nav>
          </div>
          
          <div className={`mt-auto p-6 ${isDarkMode ? 'border-slate-700' : 'border-slate-100'} border-t`}>
            <div className="flex items-center gap-3">
              <img src="https://picsum.photos/40/40" className="w-10 h-10 rounded-full border border-slate-200" alt="Profile" />
              <div>
                <p className={`text-sm font-semibold ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>Professional</p>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Free Tier</p>
              </div>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`ml-auto p-2 rounded-lg ${isDarkMode ? 'bg-slate-700 text-yellow-400 hover:bg-slate-600' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'} transition-colors`}
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Mobile Header */}
        <header className={`lg:hidden flex items-center justify-between p-4 ${isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-white/80 border-slate-200'} backdrop-blur-lg border-b sticky top-0 z-30`}>
          <button onClick={() => setIsSidebarOpen(true)} className={`p-2 ${isDarkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-100'} rounded-lg transition-colors`}>
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="font-bold gradient-text">FreelanceFlow</span>
          <div className="w-6"></div>
        </header>

        {showTool === 'calculator' ? (
          <div className={`flex-1 flex items-center justify-center p-6 ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
            <div className="relative">
              <button 
                onClick={() => setShowTool('none')} 
                className={`absolute -top-12 left-0 ${isDarkMode ? 'text-slate-400 hover:text-indigo-400' : 'text-slate-500 hover:text-indigo-600'} flex items-center gap-1 font-medium transition-colors`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Chat
              </button>
              <RateCalculator />
            </div>
          </div>
        ) : (
          <div className={`flex-1 flex flex-col h-full ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
            {/* Messages Area */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar"
            >
              {activeSession.messages.length === 0 ? (
                <div className="max-w-2xl mx-auto py-12 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-slow">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <h2 className={`text-3xl font-bold mb-2 animate-fade-in-up ${isDarkMode ? 'text-slate-100' : 'text-slate-800'}`}>How can I help you today?</h2>
                  <p className={`${isDarkMode ? 'text-slate-400' : 'text-slate-500'} mb-8 max-w-md mx-auto`}>
                    From pricing your projects to reviewing contract clauses, I'm here to support your freelance journey.
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                    {SUGGESTED_PROMPTS.map((prompt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(undefined, prompt)}
                        className={`text-left p-4 ${isDarkMode ? 'bg-slate-800 border-slate-700 hover:border-indigo-400' : 'bg-white border-slate-200 hover:border-indigo-400'} rounded-xl hover:shadow-lg hover-lift transition-all group animate-fade-in-up`}
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        <p className={`text-sm font-medium ${isDarkMode ? 'text-slate-300 group-hover:text-indigo-400' : 'text-slate-700 group-hover:text-indigo-700'}`}>{prompt}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="max-w-4xl mx-auto space-y-8 pb-32">
                  {activeSession.messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${msg.role === 'user' ? 'bg-indigo-600 text-white' : isDarkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-600'}`}>
                          {msg.role === 'user' ? 'YOU' : 'FF'}
                        </div>
                        <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-100 shimmer' : isDarkMode ? 'bg-slate-800 text-slate-200 border border-slate-700' : 'bg-white text-slate-800 border border-slate-200'} shadow-sm hover-lift`}>
                          <div className="prose prose-slate max-w-none prose-sm leading-relaxed whitespace-pre-wrap">
                            {msg.content}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="flex gap-4 items-center">
                        <div className={`w-8 h-8 rounded-full ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'} flex-shrink-0 flex items-center justify-center`}>
                          <div className="flex gap-1">
                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-400'} font-medium italic animate-pulse`}>Thinking...</p>
                          <div className="flex gap-1">
                            <div className={`w-2 h-2 ${isDarkMode ? 'bg-slate-600' : 'bg-slate-300'} rounded-full animate-pulse`}></div>
                            <div className={`w-8 h-2 ${isDarkMode ? 'bg-slate-600' : 'bg-slate-300'} rounded-full animate-pulse`} style={{ animationDelay: '200ms' }}></div>
                            <div className={`w-4 h-2 ${isDarkMode ? 'bg-slate-600' : 'bg-slate-300'} rounded-full animate-pulse`} style={{ animationDelay: '400ms' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className={`absolute bottom-0 left-0 right-0 ${isDarkMode ? 'bg-gradient-to-t from-slate-900 via-slate-900/95 to-transparent' : 'bg-gradient-to-t from-slate-50 via-slate-50/95 to-transparent'} pt-20 pb-8 px-4`}>
              <div className="max-w-4xl mx-auto">
                <form 
                  onSubmit={handleSendMessage}
                  className="relative group"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask me anything about your freelance business..."
                    disabled={isLoading}
                    className={`w-full ${isDarkMode ? 'bg-slate-800/90 text-slate-100 border-slate-600' : 'bg-white/90 text-slate-800'} backdrop-blur-sm rounded-2xl border-2 ${isDarkMode ? 'border-slate-600' : 'border-slate-200'} pl-6 pr-14 py-4 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 outline-none transition-all shadow-xl ${isDarkMode ? 'shadow-slate-900/50' : 'shadow-slate-200/50'} disabled:bg-slate-50 hover-lift`}
                  />
                  <button 
                    type="submit"
                    disabled={isLoading || !inputValue.trim()}
                    className="absolute right-2 top-2 bottom-2 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all disabled:bg-slate-200 flex items-center justify-center shadow-md hover-lift"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </form>
                <p className={`text-center text-[10px] ${isDarkMode ? 'text-slate-500' : 'text-slate-400'} mt-4 uppercase tracking-widest font-bold`}>
                  Powered by Gemini Flash 3.0 &bull; Expert Freelance Knowledge
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className={`fixed inset-0 ${isDarkMode ? 'bg-slate-900/60' : 'bg-slate-900/40'} z-40 lg:hidden backdrop-blur-sm`}
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default App;
