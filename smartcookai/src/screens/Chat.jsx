import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  ChefHat,
  Sparkles,
  Mic,
  Image,
  Bot,
  User,
  Clock,
  Flame,
  Trash2,
  Copy,
} from 'lucide-react';
import { aiService, extractApiError } from '../api/services';
import { useAuth } from '../context/AuthContext';

export default function AIChat({ setScreen }) {
  const { isAuthenticated } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Hello 👋 I am your SmartCook AI Chef. Tell me ingredients you have, and I will create amazing recipes for you.',
      time: 'Now',
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    if (!isAuthenticated) {
      alert('Please sign in to use the AI Chef');
      setScreen?.('auth');
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await aiService.generateRecipe(input);
      const recipeText = res.data.recipe;
      const added = res.data.products_added_to_cart?.length
        ? `\n\nMatched store items added to cart: ${res.data.products_added_to_cart.join(', ')}`
        : '';

      const aiReply = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `${recipeText}${added}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch (err) {
      const aiReply = {
        id: Date.now() + 1,
        sender: 'ai',
        text: `Sorry, I could not generate a recipe right now.\n\n${extractApiError(err)}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiReply]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        sender: 'ai',
        text: 'Chat cleared ✨ Start a new cooking conversation.',
        time: 'Now',
      },
    ]);
  };

  const copyMessage = (text) => {
    navigator.clipboard?.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-red-600 to-red-500 flex items-center justify-center text-white shadow-lg">
              <ChefHat size={30} />
            </div>

            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                SmartCook AI
                <Sparkles className="text-red-600" size={20} />
              </h1>

              <p className="text-sm text-gray-500">
                Your personal AI cooking assistant
              </p>
            </div>
          </div>

          <button
            onClick={clearChat}
            className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center hover:scale-110 transition-all"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`flex ${
                  message.sender === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-2xl rounded-[32px] p-6 shadow-sm border ${
                    message.sender === 'user'
                      ? 'bg-red-600 text-white border-red-600/20'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        message.sender === 'user'
                          ? 'bg-white/20'
                          : 'bg-gradient-to-r from-red-600 to-red-500 text-white'
                      }`}
                    >
                      {message.sender === 'user' ? (
                        <User size={18} />
                      ) : (
                        <Bot size={18} />
                      )}
                    </div>

                    <div>
                      <h4 className="font-bold">
                        {message.sender === 'user'
                          ? 'You'
                          : 'SmartCook AI'}
                      </h4>

                      <span
                        className={`text-xs ${
                          message.sender === 'user'
                            ? 'text-white/70'
                            : 'text-gray-500'
                        }`}
                      >
                        {message.time}
                      </span>
                    </div>
                  </div>

                  <p className="leading-relaxed whitespace-pre-line">
                    {message.text}
                  </p>

                  {message.sender === 'ai' && (
                    <div className="flex items-center gap-4 mt-5 pt-4 border-t border-gray-200/50">
                      <button
                        onClick={() => copyMessage(message.text)}
                        className="flex items-center gap-2 text-sm text-gray-500 hover:text-red-600 transition-colors"
                      >
                        <Copy size={16} /> Copy
                      </button>

                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock size={16} /> AI Generated
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Flame size={16} /> Chef Mode
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <div className="text-sm text-gray-500">SmartCook AI is cooking up a recipe...</div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 pb-6">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-3 mb-5">
          {[
            'Chicken recipes',
            'Healthy dinner ideas',
            'Quick seafood meals',
            'Spicy Indian curry',
            'Protein rich foods',
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => setInput(item)}
              className="px-5 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-medium hover:border-red-500 hover:text-red-600 transition-all"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-[32px] p-4 shadow-lg flex items-end gap-4">
            <button className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shrink-0">
              <Image size={20} />
            </button>

            <textarea
              rows={1}
              placeholder="Ask SmartCook AI anything about recipes, ingredients, nutrition, or cooking..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent outline-none resize-none max-h-40 py-3"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shrink-0">
              <Mic size={20} />
            </button>

            <button
              onClick={sendMessage}
              disabled={loading}
              className="w-14 h-14 bg-gradient-to-r from-red-600 to-red-500 rounded-2xl text-white flex items-center justify-center hover:scale-105 transition-all shadow-lg shrink-0 disabled:opacity-60"
            >
              <Send size={22} />
            </button>
          </div>

          <p className="text-center text-xs text-gray-500 mt-4">
            SmartCook AI may generate experimental recipes. Always verify food safety.
          </p>
        </div>
      </div>
    </div>
  );
}
