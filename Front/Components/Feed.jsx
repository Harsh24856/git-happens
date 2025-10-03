export default function Feed() {
  const healthTips = [
    {
      id: 1,
      title: "Nutrition During Pregnancy",
      content: "Focus on a balanced diet rich in folic acid, iron, calcium, and protein. Include plenty of fruits, vegetables, whole grains, and lean proteins.",
      category: "Nutrition",
      readTime: "3 min read",
      image: "/images/1.svg"
    },
    {
      id: 2,
      title: "Post-Delivery Recovery",
      content: "Take time to rest and recover. Follow your doctor's advice for physical activity and don't hesitate to ask for help from family and friends.",
      category: "Recovery",
      readTime: "4 min read",
      image: "/images/2.svg"
    },
    {
      id: 3,
      title: "Mental Health Awareness",
      content: "Pregnancy and post-delivery can bring emotional challenges. It's important to talk about your feelings and seek support when needed.",
      category: "Mental Health",
      readTime: "5 min read",
      image: "/images/3.svg"
    },
    {
      id: 4,
      title: "Exercise Guidelines",
      content: "Light to moderate exercise during pregnancy can help maintain fitness and prepare your body for delivery. Always consult your healthcare provider first.",
      category: "Fitness",
      readTime: "3 min read",
      image: "/images/4.svg"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-orange-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Health & Wellness Feed
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay informed with the latest maternal health tips, research, and expert advice
          </p>
        </div>

        {/* Featured Article */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12">
          <div className="md:flex">
            <div className="md:w-1/2">
              <img 
                src="/images/final.svg" 
                alt="Featured article" 
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                  Featured
                </span>
                <span className="text-gray-500 text-sm">5 min read</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Complete Guide to Maternal Health Monitoring
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Learn about the essential health metrics to track during pregnancy and post-delivery, 
                and how our AI-powered system helps identify potential risks early.
              </p>
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-orange-500 text-white rounded-full font-medium hover:from-green-600 hover:to-orange-600 transition-all duration-200 shadow-md hover:shadow-lg">
                Read More
              </button>
            </div>
          </div>
        </div>

        {/* Health Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {healthTips.map((tip) => (
            <div key={tip.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">
                    {tip.category}
                  </span>
                  <span className="text-gray-500 text-sm">{tip.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                  {tip.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {tip.content}
                </p>
                <button className="text-green-600 font-medium hover:text-green-700 transition-colors">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-green-500 to-orange-500 rounded-3xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Get the latest maternal health tips, research updates, and expert advice delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-6 py-3 bg-white text-green-600 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}