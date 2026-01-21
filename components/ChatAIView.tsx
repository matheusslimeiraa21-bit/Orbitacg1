
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles, Loader2, Gem } from 'lucide-react';
import { getHealthAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatAIView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', text: 'Olá! Sou seu Consultor ÓRBITA. Posso te ajudar a escolher a joia de prata 625 perfeita ou dar dicas de como mantê-la brilhando. O que busca hoje?', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getHealthAdvice(input);
      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response || 'Desculpe, meu catálogo está indisponível no momento.',
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: 'Erro ao conectar. Tente novamente mais tarde.',
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Chat Header */}
      <div className="p-4 border-b bg-stone-50 flex items-center gap-3">
        <div className="bg-stone-900 p-2 rounded-xl text-white">
          <Gem size={20} />
        </div>
        <div>
          <h3 className="font-bold text-stone-800 font-display">Consultoria de Estilo</h3>
          <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Especialista em Prata 625</p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-stone-100 text-stone-600' : 'bg-stone-900 text-white'}`}>
                {msg.role === 'user' ? <User size={14} /> : <Sparkles size={14} />}
              </div>
              <div className={`p-4 rounded-3xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-stone-800 text-white rounded-tr-none shadow-md' : 'bg-stone-100 text-stone-800 rounded-tl-none'}`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-stone-50 p-4 rounded-3xl rounded-tl-none flex items-center gap-2">
              <Loader2 className="animate-spin text-stone-400" size={16} />
              <span className="text-xs text-stone-400 font-medium">Analisando tendências...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t bg-white mb-2">
        <div className="flex items-center gap-2 bg-stone-50 rounded-full p-1 pl-4 border border-stone-100 focus-within:border-stone-300 transition-all">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Qual peça você gostaria de ver hoje?"
            className="flex-1 bg-transparent border-none focus:outline-none text-sm py-2"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`p-2 rounded-full transition-all ${input.trim() && !isLoading ? 'bg-stone-900 text-white shadow-md' : 'bg-stone-200 text-stone-400'}`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAIView;
