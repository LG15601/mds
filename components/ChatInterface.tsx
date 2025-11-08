import React, { useState, useRef, useEffect } from 'react';
import type { Role, ChatMessage, QuickAction } from '../types';
import { generateTextStream } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';

interface ChatInterfaceProps {
  role: Role;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ role }) => {
  const { agent } = role;
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'initial', text: agent.welcomeMessage, sender: 'agent' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (prompt: string) => {
    if (!prompt.trim() || isLoading) return;
    setIsLoading(true);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: prompt,
      sender: 'user',
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    const agentMessageId = (Date.now() + 1).toString();
    const agentTypingMessage: ChatMessage = {
      id: agentMessageId,
      text: '',
      sender: 'agent',
      isTyping: true
    };
    setMessages(prev => [...prev, agentTypingMessage]);
    
    let fullResponse = '';
    await generateTextStream({ prompt, persona: agent.persona, model: agent.model }, (chunk) => {
        fullResponse += chunk;
        setMessages(prev => prev.map(msg => 
            msg.id === agentMessageId ? { ...msg, text: fullResponse, isTyping: true } : msg
        ));
    });

    setMessages(prev => prev.map(msg => 
        msg.id === agentMessageId ? { ...msg, isTyping: false } : msg
    ));
    setIsLoading(false);
  };

  const handleQuickAction = (action: QuickAction) => {
    handleSendMessage(action.prompt);
  };

  return (
    <div className="flex flex-col h-full bg-white border border-bleu-gris-clair rounded-xl shadow-md overflow-hidden">
      <div className="p-4 border-b border-bleu-gris-clair flex items-center space-x-4">
        <div className="relative">
            <img src={role.avatar} alt="agent avatar" className="h-10 w-10 rounded-full object-cover" />
            <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-accent-bleu ring-2 ring-white"></span>
        </div>
        <div>
          <h2 className="text-lg font-bold font-display text-bleu-nuit">Chat avec {agent.name}</h2>
          <p className="text-sm text-bleu-nuit/70">{role.title}</p>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-blanc-casse">
        {messages.map((message) => (
          <div key={message.id} className={`flex items-start gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`px-4 py-2.5 rounded-2xl max-w-lg shadow-sm ${message.sender === 'user' ? 'bg-bleu-nuit text-white rounded-br-lg' : 'bg-bleu-gris-clair text-bleu-nuit rounded-bl-lg'}`}>
              {message.isTyping && message.text === '' ? <LoadingSpinner /> : <p className="text-sm whitespace-pre-wrap">{message.text}</p>}
              {message.isTyping && message.text !== '' && <span className={`inline-block w-1.5 h-3 ${message.sender === 'user' ? 'bg-white' : 'bg-bleu-nuit/50'} animate-pulse ml-1 rounded-full`} />}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-bleu-gris-clair bg-white">
        <div className="flex flex-wrap gap-2 mb-3">
            {agent.quickActions.map((action) => (
                <button
                    key={action.label}
                    onClick={() => handleQuickAction(action)}
                    disabled={isLoading}
                    className="px-3 py-1 text-xs bg-bleu-gris-clair text-bleu-nuit/80 rounded-full hover:bg-opacity-80 disabled:opacity-50 transition-colors"
                >
                    {action.label}
                </button>
            ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(input); }} className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Discutez avec ${agent.name}...`}
            disabled={isLoading}
            className="flex-1 px-4 py-2 bg-bleu-gris-clair border-transparent text-bleu-nuit rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-bleu transition-all placeholder:text-bleu-nuit/50"
          />
          <button type="submit" disabled={isLoading} className="px-5 py-2 bg-bleu-nuit text-white rounded-lg font-display font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-bleu-nuit transition-all shadow-sm hover:shadow-md">
            {isLoading ? <LoadingSpinner /> : 'Envoyer'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;