import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../src/contexts/AuthContext';
import apiService from '../src/utils/api';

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

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-pink-100">
        <div className="bg-[#fce7f3] px-6 py-5 border-b border-pink-100 relative overflow-hidden">
          {/* Background image layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "url('/images/final.svg')",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "right center",
              backgroundSize: "40%",
              opacity: 1,
              mixBlendMode: "normal",
            }}
          />
          <div className="absolute inset-0 bg-pink-50/60 pointer-events-none" />

          <h2 className="relative text-2xl font-semibold text-pink-700 flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-10 w-10">
              <img
                src="/images/logo.svg"
                alt="maternal care icon"
                className="max-h-8 w-auto object-contain"
              />
            </span>
            Post-Delivery AI Assistant
          </h2>
          <p className="relative text-sm text-pink-700/70 mt-1">
            Get personalized advice for your post-delivery journey
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Topic Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Choose a topic:
            </label>
            <select 
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
              {topics.map(topic => (
                <option key={topic.category} value={topic.category}>
                  {topic.title}
                </option>
              ))}
            </select>
            {selectedTopicInfo && (
              <p className="text-sm text-gray-600 mt-1">{selectedTopicInfo.description}</p>
            )}
          </div>

          {/* Query Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your question:
            </label>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe your concern or question..."
              rows={4}
              maxLength={500}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
            />
            <div className="text-right text-sm text-gray-500 mt-1">
              {query.length}/500 characters
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={getAdvice}
            disabled={loading || !query.trim()}
            className="w-full bg-pink-600 text-white py-3 px-4 rounded-xl hover:bg-pink-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Getting advice...' : 'Get AI Advice'}
          </button>

          {/* Error Display */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Advice Display */}
          {advice && (
            <div className="p-4 bg-pink-50 border border-pink-200 rounded-xl">
              <h3 className="font-semibold text-pink-800 mb-2">AI Advice:</h3>
              <div className="text-gray-700 whitespace-pre-wrap">{advice}</div>
              <div className="mt-4 text-xs text-gray-500 border-t pt-2">
                <strong>Disclaimer:</strong> This advice is AI-generated and should not replace professional medical consultation. 
                Always consult with your healthcare provider for serious concerns.
              </div>
            </div>
          )}

          {/* Quick Tips */}
          <div className="p-4 bg-gray-50 rounded-xl">
            <h3 className="font-semibold text-gray-800 mb-2">Quick Tips:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Be specific about your concerns for better advice</li>
              <li>• Include relevant details like timing or symptoms</li>
              <li>• For urgent medical issues, contact your healthcare provider immediately</li>
              <li>• This AI assistant is here to provide supportive guidance, not medical diagnosis</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}  