import React from 'react';
import PostDeliveryAdvice from '../components/PostDeliveryAdvice';

const PostDeliverySupport = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Post-Delivery AI Support
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get personalized advice and support for your post-delivery journey. 
            Our AI assistant is here to help with breastfeeding, recovery, and general wellness questions.
          </p>
        </div>
        
        <PostDeliveryAdvice />
        
        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            How to Use This Tool
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-700 mb-2">What You Can Ask:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Breastfeeding difficulties and tips</li>
                <li>• Physical recovery concerns</li>
                <li>• Stretch mark prevention and care</li>
                <li>• Emotional and mental health support</li>
                <li>• General post-delivery questions</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-2">Important Notes:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• This is AI-generated guidance, not medical diagnosis</li>
                <li>• Always consult your healthcare provider for serious concerns</li>
                <li>• For emergencies, contact medical professionals immediately</li>
                <li>• Keep questions under 500 characters for best results</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 inline-block">
            <p className="text-blue-800 text-sm">
              <strong>Remember:</strong> You're doing great! Post-delivery recovery is a journey, 
              and it's normal to have questions and concerns. This AI assistant is here to support you, 
              but your healthcare team is your primary resource for medical guidance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDeliverySupport;