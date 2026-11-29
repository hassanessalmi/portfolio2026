import { useState, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const visibleMessages = useMemo(
    () => [{ textKey: 'chatbot.greeting', sender: 'bot' }, ...messages],
    [messages]
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [visibleMessages]);

  const getResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    const questions = t('chatbot.questions', { returnObjects: true });
    const index = questions.findIndex(question =>
      question.keywords.some(keyword => lowerQuery.includes(keyword.toLowerCase()))
    );

    return index >= 0 ? `chatbot.questions.${index}.response` : 'chatbot.fallback';
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    const botReplyKey = getResponse(input);
    setTimeout(() => {
      setMessages(prev => [...prev, { textKey: botReplyKey, sender: 'bot' }]);
    }, 400);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="fixed bottom-24 right-6 w-96 h-128 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200 dark:border-gray-700 z-50"
        >
          <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <h3 className="font-bold">{t('chatbot.title')}</h3>
            <button onClick={onClose} className="text-white hover:opacity-80" aria-label={t('chatbot.close')}>{t('chatbot.close_icon')}</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {visibleMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}>
                  {msg.textKey ? t(msg.textKey) : msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={t('chatbot.placeholder')}
              className="flex-1 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={sendMessage} className="px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
              {t('chatbot.send')}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Chatbot;
