import React, { useState, useEffect } from 'react';

const PostDeliveryAdvice = () => {
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('general');
  const [query, setQuery] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTopics();
  }, []);

  const fetchTopics = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/post-delivery/topics', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setTopics(data.topics);
      }
    } catch (err) {
      console.error('Failed to fetch topics:', err);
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
      const token = localStorage.getItem('token');
      const endpoint = selectedTopic === 'general' ? '/advice' : `/${selectedTopic.replace('_', '-')}`;
      
      const requestBody = selectedTopic === 'general' 
        ? { query }
        : selectedTopic === 'recovery'
        ? { concern: query, daysPostDelivery: null }
        : { [selectedTopic === 'breastfeeding' ? 'issue' : 'concern']: query };

      const response = await fetch(`/api/post-delivery${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();
      
      if (data.success) {
        setAdvice(data.advice);
      } else {
        setError(data.error || 'Failed to get advice');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedTopicInfo = topics.find(t => t.category === selectedTopic);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Post-Delivery AI Assistant</h2>
      
      {/* Topic Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Choose a topic:
        </label>
        <select 
          value={selectedTopic}
          onChange={(e) => setSelectedTopic(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your question:
        </label>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Describe your concern or question..."
          rows={4}
          maxLength={500}
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
        />
        <div className="text-right text-sm text-gray-500 mt-1">
          {query.length}/500 characters
        </div>
      </div>

      {/* Submit Button */}
      <button
        onClick={getAdvice}
        disabled={loading || !query.trim()}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? 'Getting advice...' : 'Get AI Advice'}
      </button>

      {/* Error Display */}
      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {/* Advice Display */}
      {advice && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <h3 className="font-semibold text-blue-800 mb-2">AI Advice:</h3>
          <div className="text-gray-700 whitespace-pre-wrap">{advice}</div>
          <div className="mt-4 text-xs text-gray-500 border-t pt-2">
            <strong>Disclaimer:</strong> This advice is AI-generated and should not replace professional medical consultation. 
            Always consult with your healthcare provider for serious concerns.
          </div>
        </div>
      )}

      {/* Quick Tips */}
      <div className="mt-8 p-4 bg-gray-50 rounded-md">
        <h3 className="font-semibold text-gray-800 mb-2">Quick Tips:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Be specific about your concerns for better advice</li>
          <li>• Include relevant details like timing or symptoms</li>
          <li>• For urgent medical issues, contact your healthcare provider immediately</li>
          <li>• This AI assistant is here to provide supportive guidance, not medical diagnosis</li>
        </ul>
      </div>
    </div>
  );
};

export default PostDeliveryAdvice;