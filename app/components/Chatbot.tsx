import { lazy, Suspense, useEffect, useState } from "react";
import { useLocation } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import chatbotAvatar from "~/assets/brand/chatbot-avatar.png";

// The chat window (and everything it needs) is only downloaded when it is
// first opened, so it stays out of the bundle every page loads.
const loadChatWindow = () => import("./ChatBot/ChatBotCard");
const ChatBotCard = lazy(loadChatWindow);

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const { pathname } = useLocation();

  // Show welcome bubble exactly 2s after mount — independent of intro animation
  useEffect(() => {
    const showTimer = setTimeout(() => setShowWelcome(true), 2000);
    const hideTimer = setTimeout(() => setShowWelcome(false), 8000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  const handleOpen = () => {
    setShowWelcome(false);
    setIsOpen(true);
  };

  const launcher = (
    <div
      className={`fixed ${
        pathname.startsWith("/dashboard") ? "bottom-20 lg:bottom-4" : "bottom-4"
      } right-4 z-50 flex flex-col items-end gap-3`}
    >
      {/* Welcome bubble */}
      <AnimatePresence>
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-[220px] bg-white text-[#0E2C5E] text-sm font-medium px-4 py-3 rounded-2xl rounded-br-sm shadow-lg border border-[#EFE7F6] cursor-pointer"
            onClick={handleOpen}
          >
            👋 Hi! I'm the IEEE AI Assistant. Got a question? I'm here to help!
            {/* Tail */}
            <span className="absolute -bottom-2 right-4 w-0 h-0 border-l-8 border-l-transparent border-r-0 border-t-8 border-t-white" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatbot toggle button — hovering/focusing it starts downloading the chat window */}
      <button
        onClick={handleOpen}
        onPointerEnter={loadChatWindow}
        onFocus={loadChatWindow}
        className="cursor-pointer w-17 h-17 rounded-full bg-[#4460EF] hover:bg-[#364dbe] flex justify-center items-center shadow-lg transition-colors duration-200"
        aria-label="Open AI Assistant"
      >
        <img
          className="w-10 h-10"
          src={chatbotAvatar}
          alt="IEEE AI Assistant"
          width={40}
          height={40}
          decoding="async"
        />
      </button>
    </div>
  );

  if (!isOpen) {
    return launcher;
  }

  return (
    <Suspense fallback={launcher}>
      <AnimatePresence>
        {isOpen && <ChatBotCard setIsOpen={setIsOpen} />}
      </AnimatePresence>
    </Suspense>
  );
}
