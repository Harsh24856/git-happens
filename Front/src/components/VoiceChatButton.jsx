import { useState } from 'react';
import GeminiLiveChat from './GeminiLiveChat';

const VoiceChatButton = ({ 
  category = 'general', 
  className = '',
  size = 'normal',
  variant = 'primary'
}) => {
  const [showChat, setShowChat] = useState(false);

  const sizeClasses = {
    small: 'w-10 h-10 text-sm',
    normal: 'w-12 h-12 text-base',
    large: 'w-16 h-16 text-lg'
  };

  const variantClasses = {
    primary: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
    secondary: 'bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600',
    floating: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-2xl hover:shadow-3xl'
  };

  return (
    <>
      <button
        onClick={() => setShowChat(true)}
        className={`
          ${sizeClasses[size]}
          ${variantClasses[variant]}
          ${className}
          rounded-full flex items-center justify-center text-white font-semibold 
          transition-all duration-300 transform hover:scale-110 active:scale-95
          focus:outline-none focus:ring-4 focus:ring-purple-300
        `}
        title="Start voice chat with AI assistant"
        aria-label="Start voice chat"
      >
        🎙️
      </button>

      {showChat && (
        <GeminiLiveChat 
          category={category}
          onClose={() => setShowChat(false)}
        />
      )}
    </>
  );
};

export default VoiceChatButton;