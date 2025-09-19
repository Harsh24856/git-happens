import { useNavigate } from "react-router-dom";

export default function Content() {
  const navigate = useNavigate();

  const coreFeatures = [
    {
      icon: "📱",
      title: "Offline-First Technology",
      description: "Works on low-cost tablets without internet connectivity, syncing data when connected"
    },
    {
      icon: "🎯",
      title: "Risk Assessment Engine",
      description: "On-device ML analyzes data to classify risk tiers and identify top health contributors"
    },
    {
      icon: "🏥",
      title: "Government Integration",
      description: "Seamlessly syncs with government health systems and triggers referrals when needed"
    },
    {
      icon: "🎨",
      title: "Cultural Sensitivity",
      description: "Stigma-safe education through culturally appropriate animations and counseling"
    }
  ];

  const workflow = [
    {
      step: "01",
      title: "Maternal Profiling",
      description: "Classify women as pre-delivery or post-delivery, collect health and pregnancy history",
      color: "pink"
    },
    {
      step: "02", 
      title: "Risk Assessment",
      description: "Analyze data for risk classification and identify key health contributors",
      color: "blue"
    },
    {
      step: "03",
      title: "Personalized Counseling",
      description: "Provide culturally sensitive guidance through animations and targeted advice",
      color: "purple"
    },
    {
      step: "04",
      title: "Follow-up & Referrals",
      description: "Schedule follow-ups, trigger referrals, and flag high-risk cases for supervisors",
      color: "green"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-100/30 to-blue-100/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="mb-6">
              <span className="px-4 py-2 bg-gradient-to-r from-pink-500 to-blue-600 text-white rounded-full text-sm font-medium">
                Serving Underserved Communities
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Maternal Health
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-600">
                For Everyone
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
              Offline-first risk screening and counseling for underserved pregnant women in BPL households. 
              Delivering personalized care where it's needed most, even without internet connectivity.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button 
                onClick={() => navigate("/signup")}
                className="px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full font-semibold text-lg hover:from-pink-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                Start Health Screening
              </button>
              <button 
                onClick={() => navigate("/field-guide")}
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full font-semibold text-lg hover:border-pink-500 hover:text-pink-600 transition-all duration-200"
              >
                Field Worker Guide
              </button>
            </div>

            {/* Key Stats */}
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-2xl font-bold text-pink-600 mb-1">Offline-First</div>
                <div className="text-sm text-gray-600">Works without internet</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-2xl font-bold text-blue-600 mb-1">BPL Focused</div>
                <div className="text-sm text-gray-600">Serving underserved communities</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-2xl font-bold text-purple-600 mb-1">AI-Powered</div>
                <div className="text-sm text-gray-600">On-device risk assessment</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Technology That Works Everywhere
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built for field workers serving underserved communities with limited connectivity and resources.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreFeatures.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-gray-50 to-white border border-gray-100">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Workflow Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach to maternal health screening and counseling
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflow.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 h-full">
                  <div className={`w-12 h-12 bg-gradient-to-r from-${step.color}-400 to-${step.color}-500 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4`}>
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
                {index < workflow.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gray-300 transform -translate-y-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Impact & Mission Section */}
      <div className="py-20 bg-gradient-to-r from-pink-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Bridging Healthcare Gaps
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Delivering essential maternal healthcare to underserved communities through innovative offline-first technology
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white">🏠</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Doorstep Care</h3>
                <p className="text-gray-600">Bringing healthcare directly to BPL households where access is limited.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white">📊</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Data-Driven Insights</h3>
                <p className="text-gray-600">On-device ML provides immediate risk assessment and personalized recommendations.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white">🤝</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">System Integration</h3>
                <p className="text-gray-600">Seamlessly connects with government health systems for comprehensive care coordination.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-20 bg-gradient-to-r from-pink-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join our mission to provide quality maternal healthcare to every woman, regardless of location or connectivity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate("/signup")}
              className="px-10 py-4 bg-white text-pink-600 rounded-full font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Start Screening
            </button>
            <button 
              onClick={() => navigate("/supervisor-dashboard")}
              className="px-10 py-4 border-2 border-white text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-200"
            >
              Supervisor Access
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
