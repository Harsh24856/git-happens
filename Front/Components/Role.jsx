import { useNavigate } from "react-router-dom";

export default function Role() {
  const navigate = useNavigate();
  
  const primaryServices = [
    {
      title: "Pre-Delivery Screening",
      description: "Comprehensive risk assessment and counseling for pregnant women using offline-first technology.",
      icon: "🤰",
      route: "/pre-peg",
      features: ["Risk Assessment", "Health Profiling", "Offline Screening", "Referral Triggers"],
      priority: "high"
    },
    {
      title: "Post-Delivery Support", 
      description: "Postpartum care guidance and monitoring for new mothers with AI-powered insights.",
      icon: "👶",
      route: "/post-del",
      features: ["Recovery Monitoring", "Postpartum Screening", "Follow-up Scheduling", "Risk Flagging"],
      priority: "high"
    }
  ];

  const supportTools = [
    {
      title: "Field Worker Dashboard",
      description: "Tools and resources for healthcare workers serving underserved communities.",
      icon: "👩‍⚕️",
      route: "/field-dashboard",
      features: ["Patient Management", "Offline Sync", "Risk Alerts", "Government Integration"]
    },
    {
      title: "Referral Management",
      description: "Track and manage hospital referrals for high-risk maternal health cases.",
      icon: "🏥",
      route: "/referral-dashboard",
      features: ["Hospital Referrals", "Status Tracking", "Facility Directory", "Analytics"]
    },
    {
      title: "Supervisor Portal",
      description: "Administrative oversight and case management for healthcare supervisors.",
      icon: "👨‍💼", 
      route: "/supervisor-dashboard",
      features: ["Case Reviews", "Risk Escalation", "Performance Metrics", "Resource Allocation"]
    },
    {
      title: "Cultural Education",
      description: "Stigma-safe health education through culturally appropriate animations and content.",
      icon: "🎨",
      route: "/education-hub",
      features: ["Animation Library", "Cultural Content", "Language Support", "Interactive Learning"]
    },
    {
      title: "System Integration",
      description: "Government health system connectivity and data synchronization tools.",
      icon: "🔗",
      route: "/integration-hub", 
      features: ["Data Sync", "Government APIs", "Referral System", "Compliance Tools"]
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Core Screening Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Essential maternal health screening and counseling services designed for underserved communities with limited connectivity.
          </p>
        </div>

        {/* Primary Services */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {primaryServices.map((service, index) => (
            <div key={index} className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-pink-200">
              {/* Priority Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="px-3 py-1 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold rounded-full">
                  CORE SERVICE
                </span>
              </div>
              
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-blue-50 opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              
              <div className="relative p-8">
                <div className="flex items-center mb-6">
                  <div className="text-5xl mr-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                  {service.description}
                </p>

                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Capabilities:</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-pink-500 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => navigate(service.route)}
                  className="w-full px-6 py-4 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white rounded-xl font-semibold text-lg transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  Start Screening
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Support Tools Section */}
        <div className="mb-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Supporting Infrastructure
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Additional tools and resources to support field workers, supervisors, and system integration.
            </p>
          </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {supportTools.map((tool, index) => (
            <div 
              key={index}
              onClick={() => navigate(tool.route)}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-200 hover:border-blue-300 group"
            >
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-200">{tool.icon}</div>
              <h4 className="font-semibold text-gray-900 mb-2">{tool.title}</h4>
              <p className="text-gray-600 text-sm mb-4">{tool.description}</p>
              
              <div className="space-y-1">
                {tool.features.slice(0, 2).map((feature, idx) => (
                  <div key={idx} className="flex items-center text-xs text-gray-500">
                    <div className="w-1 h-1 bg-blue-400 rounded-full mr-2"></div>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Prototype Notice */}
        <div className="mt-16 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start">
            <div className="text-2xl mr-4">🚧</div>
            <div>
              <h4 className="font-semibold text-yellow-800 mb-2">Prototype Phase</h4>
              <p className="text-yellow-700 text-sm leading-relaxed">
                This is a web-based prototype demonstrating the core functionality. The production system will be deployed on 
                low-cost tablets with offline-first capabilities, designed specifically for field workers serving BPL households 
                in areas with limited connectivity. Currently using Gemini AI for demonstration purposes.
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
