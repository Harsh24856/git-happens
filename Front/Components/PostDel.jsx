import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../src/contexts/AuthContext';
import apiService from '../src/utils/api';
import GeminiLiveChat from '../src/components/GeminiLiveChat';

export default function PostDel() {
  const { user, loading: authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('general');
  const [query, setQuery] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [topicsLoading, setTopicsLoading] = useState(true);
  const [topicsError, setTopicsError] = useState('');
  const [showLiveChat, setShowLiveChat] = useState(false);

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      setTopicsLoading(true);
      setTopicsError('');
      console.log('Fetching topics from API...');
      
      const data = await apiService.getAdviceTopics();
      console.log('Topics API response:', data);
      
      if (data.success) {
        setTopics(data.topics);
        console.log('Topics loaded successfully:', data.topics);
      } else {
        throw new Error('Failed to fetch topics from API');
      }
    } catch (err) {
      console.error('Failed to fetch topics:', err);
      setTopicsError(err.message);
      
      // Fallback topics if API fails
      const fallbackTopics = [
        {
          category: 'general',
          title: 'General Advice',
          description: 'Ask any post-delivery related question'
        },
        {
          category: 'breastfeeding',
          title: 'Breastfeeding Support',
          description: 'Get help with latching, milk supply, and feeding schedules'
        },
        {
          category: 'recovery',
          title: 'Post-Delivery Recovery',
          description: 'Tips for physical recovery and healing after childbirth'
        },
        {
          category: 'stretch_marks',
          title: 'Stretch Mark Care',
          description: 'Advice on preventing and treating stretch marks'
        },
        {
          category: 'mental_health',
          title: 'Mental Health Support',
          description: 'Support for postpartum emotions and mental wellbeing'
        }
      ];
      
      setTopics(fallbackTopics);
      console.log('Using fallback topics:', fallbackTopics);
    } finally {
      setTopicsLoading(false);
    }
  };

  const getAdvice = async () => {
    if (!query.trim()) {
      setError('Please enter your question');
      return;
    }

    setLoading(true);
    setError('');
    setAdvice('');

    try {
      let data;
      
      switch (selectedTopic) {
        case 'general':
          data = await apiService.getGeneralAdvice(query);
          break;
        case 'breastfeeding':
          data = await apiService.getBreastfeedingAdvice(query);
          break;
        case 'recovery':
          data = await apiService.getRecoveryAdvice(query);
          break;
        case 'stretch_marks':
          data = await apiService.getStretchMarkAdvice(query);
          break;
        case 'mental_health':
          data = await apiService.getMentalHealthAdvice(query);
          break;
        default:
          data = await apiService.getGeneralAdvice(query);
      }
      
      if (data.success) {
        setAdvice(data.advice);
      } else {
        setError(data.error || 'Failed to get advice');
      }
    } catch (err) {
      console.error('Error getting advice:', err);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedTopicInfo = topics.find(t => t.category === selectedTopic);

  const fillDemoQuery = () => {
    setSelectedTopic('breastfeeding');
    setQuery('I am having trouble with breastfeeding. My baby seems to have difficulty latching properly, and I am experiencing some pain during feeding. My milk supply also seems low. This is my first baby and I am feeling quite overwhelmed. What can I do to improve the breastfeeding experience for both me and my baby?');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 py-12">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-3xl">👶</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Post-Delivery Support
          </h1>
          <p className="text-lg text-pink-100 max-w-2xl mx-auto mb-6">
            Get personalized AI-powered advice for your postpartum journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={fillDemoQuery}
              className="inline-flex items-center px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-2xl text-white font-semibold transition-all duration-200 hover:scale-105"
            >
              <span className="mr-2">🎯</span>
              Fill Demo Question
            </button>
            <button
              onClick={() => setShowLiveChat(true)}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 backdrop-blur-sm border border-green-400/30 rounded-2xl text-white font-semibold transition-all duration-200 hover:scale-105 shadow-lg"
            >
              <span className="mr-2">🎙️</span>
              Start Live Voice Chat
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 -mt-6 relative z-10 pb-12">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column - Input Section */}
          <div className="space-y-6">
            
            {/* Topic Selection */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white text-lg">💭</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Choose Your Topic</h3>
                  <p className="text-gray-600 text-xs">Select the area you need help with</p>
                </div>
              </div>
              <select 
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-300 transition-all duration-200"
              >
                {topics.map(topic => (
                  <option key={topic.category} value={topic.category}>
                    {topic.title}
                  </option>
                ))}
              </select>
              {selectedTopicInfo && (
                <div className="mt-3 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                  <p className="text-xs text-gray-700 flex items-center">
                    <span className="text-purple-500 mr-2">ℹ️</span>
                    {selectedTopicInfo.description}
                  </p>
                </div>
              )}
            </div>

            {/* Query Input */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white text-lg">❓</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Your Question</h3>
                  <p className="text-gray-600 text-xs">Tell us what's on your mind</p>
                </div>
              </div>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Describe your concern or question in detail. The more specific you are, the better advice we can provide..."
                rows={8}
                maxLength={500}
                className="w-full p-3 bg-white/70 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-300 resize-none transition-all duration-200 placeholder-gray-500"
              />
              <div className="flex justify-between items-center mt-2">
                <div className="flex items-center text-xs text-gray-600">
                  <span className="text-blue-500 mr-2">💡</span>
                  Be as specific as possible for better advice
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{query.length}/500</span>
              </div>
            </div>

            {/* Submit Button */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
              <button
                onClick={getAdvice}
                disabled={loading || !query.trim()}
                className={`w-full py-4 px-6 rounded-2xl font-bold text-lg text-white transition-all duration-300 ${
                  loading || !query.trim()
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:via-purple-700 hover:to-indigo-700 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                }`}
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Getting AI Advice...
                  </div>
                ) : (
                  "Get Personalized Advice ✨"
                )}
              </button>
            </div>

            {/* Quick Tips */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mr-3">
                  <span className="text-white text-lg">💡</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Tips for Better Results</h3>
                  <p className="text-gray-600 text-xs">Get the most out of your AI consultation</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start p-3 bg-green-50 rounded-xl">
                  <div className="w-6 h-6 bg-green-500 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <p className="text-xs text-green-800 font-medium">Be specific about your concerns and symptoms</p>
                </div>
                <div className="flex items-start p-3 bg-green-50 rounded-xl">
                  <div className="w-6 h-6 bg-green-500 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <p className="text-xs text-green-800 font-medium">Include timing and context when relevant</p>
                </div>
                <div className="flex items-start p-3 bg-red-50 rounded-xl">
                  <div className="w-6 h-6 bg-red-500 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">!</span>
                  </div>
                  <p className="text-xs text-red-800 font-medium">For urgent issues, contact your healthcare provider</p>
                </div>
                <div className="flex items-start p-3 bg-blue-50 rounded-xl">
                  <div className="w-6 h-6 bg-blue-500 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs">ℹ</span>
                  </div>
                  <p className="text-xs text-blue-800 font-medium">This tool provides supportive guidance, not diagnosis</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Results Section */}
          <div className="space-y-6">

            {/* Error Display */}
            {error && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-red-200">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center mr-3">
                    <span className="text-white text-lg">⚠️</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-red-800">Something went wrong</h3>
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Advice Display */}
            {advice && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg border border-white/50 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 px-6 py-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mr-3">
                      <span className="text-white text-lg">🤖</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">AI-Generated Advice</h3>
                      <p className="text-white/80 text-xs">Personalized guidance for your situation</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-gray-800 whitespace-pre-wrap leading-relaxed mb-4">{advice}</div>
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-xl p-4">
                    <div className="flex items-start">
                      <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
                        <span className="text-white text-sm">⚠️</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-yellow-800 mb-1">Important Disclaimer</h4>
                        <p className="text-xs text-yellow-700 leading-relaxed">
                          This advice is AI-generated for informational purposes only and should not replace professional medical consultation. 
                          Always consult with your healthcare provider for serious concerns or medical decisions.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Placeholder when no advice */}
            {!advice && !error && !loading && (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-white/50 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-gray-500">💬</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Ready to Help</h3>
                <p className="text-sm text-gray-600">
                  Select a topic and ask your question to get personalized AI-powered advice for your postpartum journey.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gemini Live Chat Modal */}
      {showLiveChat && (
        <GeminiLiveChat 
          category="post_delivery"
          onClose={() => setShowLiveChat(false)}
        />
      )}
    </div>
  );
}