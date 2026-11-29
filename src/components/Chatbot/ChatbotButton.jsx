import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ChatbotModal from './ChatbotModal';

const ChatbotButton = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-2xl flex items-center justify-center text-2xl z-50 hover:shadow-blue-500/30 transition-all"
        aria-label={t('chatbot.open')}
      >
        💬
      </motion.button>
      <ChatbotModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default ChatbotButton;
