import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLocation } from 'react-router-dom';
import VoiceChatButton from './VoiceChatButton';

const FloatingVoiceChat = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [category, setCategory] = useState('general');

  useEffect(() => {
    // Show floating button only for authenticated users
    if (!user) {
      setIsVisible(false);
      return;
    }

    // Determine category based on current route
    const path = location.pathname.toLowerCase();
    let currentCategory = 'general';

    if (path.includes('post-delivery') || path.includes('postdel')) {
      currentCategory = 'post_delivery';
    } else if (path.includes('pregnancy') || path.includes('prenatal')) {
      currentCategory = 'pregnancy';
    } else if (path.includes('health')) {
      currentCategory = 'health';
    }

    setCategory(currentCategory);

    // Hide on certain pages where it might interfere
    const hiddenPaths = ['/signin', '/signup', '/'];
    const shouldHide = hiddenPaths.some(hiddenPath => 
      path === hiddenPath || path.startsWith(hiddenPath + '/')
    );

    setIsVisible(!shouldHide);
  }, [user, location.pathname]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="relative group">
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
          Talk to AI Assistant
          <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>

        {/* Pulse animation ring */}
        <div className="absolute inset-0 rounded-full bg-purple-400 animate-ping opacity-20"></div>
        
        {/* Main button */}
        <VoiceChatButton 
          category={category}
          size="large"
          variant="floating"
          className="relative animate-bounce hover:animate-none"
        />

        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 opacity-20 blur-xl -z-10"></div>
      </div>
    </div>
  );
};

export default FloatingVoiceChat;