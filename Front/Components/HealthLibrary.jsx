import { useState, useEffect } from "react";
import { useAuth } from "../src/contexts/AuthContext";

export default function HealthLibrary() {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("pregnancy");
  const [searchTerm, setSearchTerm] = useState("");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    { id: "pregnancy", name: "Pregnancy", icon: "🤰", color: "purple" },
    { id: "nutrition", name: "Nutrition", icon: "🥗", color: "green" },
    { id: "exercise", name: "Exercise", icon: "🏃‍♀️", color: "blue" },
    { id: "postpartum", name: "Postpartum", icon: "👶", color: "pink" },
    { id: "breastfeeding", name: "Breastfeeding", icon: "🤱", color: "orange" },
    { id: "mental_health", name: "Mental Health", icon: "🧠", color: "indigo" },
    { id: "baby_care", name: "Baby Care", icon: "👼", color: "yellow" },
    { id: "emergency", name: "Emergency", icon: "🚨", color: "red" }
  ];

  const sampleArticles = {
    pregnancy: [
      {
        id: 1,
        title: "First Trimester: What to Expect",
        summary: "Learn about the changes in your body and baby's development during the first 12 weeks.",
        readTime: "5 min read",
        category: "pregnancy",
        featured: true,
        content: `
# First Trimester: What to Expect

The first trimester is an exciting and crucial time in your pregnancy journey. Here's what you need to know:

## Physical Changes
- Morning sickness (nausea and vomiting)
- Breast tenderness and enlargement
- Fatigue and increased need for sleep
- Frequent urination
- Food aversions and cravings

## Baby's Development
- **Week 4-6**: Heart begins to beat
- **Week 8**: Major organs start forming
- **Week 10**: Baby is now called a fetus
- **Week 12**: All major organs are formed

## Important Tips
1. Take prenatal vitamins with folic acid
2. Avoid alcohol, smoking, and certain medications
3. Eat a balanced diet with plenty of nutrients
4. Stay hydrated
5. Get adequate rest

## When to Call Your Doctor
- Severe nausea and vomiting
- Heavy bleeding
- Severe abdominal pain
- High fever
- Persistent headaches

Remember, every pregnancy is different. Don't hesitate to contact your healthcare provider with any concerns.
        `
      },
      {
        id: 2,
        title: "Prenatal Vitamins: A Complete Guide",
        summary: "Everything you need to know about prenatal vitamins and their importance.",
        readTime: "4 min read",
        category: "pregnancy",
        content: `
# Prenatal Vitamins: A Complete Guide

Prenatal vitamins are specially formulated supplements designed to support you and your baby's health during pregnancy.

## Key Nutrients
- **Folic Acid (400-800 mcg)**: Prevents neural tube defects
- **Iron (27 mg)**: Prevents anemia and supports increased blood volume
- **Calcium (1000 mg)**: Builds strong bones and teeth
- **DHA**: Supports brain and eye development
- **Vitamin D**: Helps calcium absorption

## When to Start
Start taking prenatal vitamins at least one month before trying to conceive, or as soon as you find out you're pregnant.

## Tips for Taking Prenatal Vitamins
1. Take with food to reduce nausea
2. Take at the same time each day
3. If you experience constipation, increase fiber and water intake
4. Don't take with calcium-rich foods if your vitamin contains iron

Consult your healthcare provider to choose the right prenatal vitamin for your needs.
        `
      }
    ],
    nutrition: [
      {
        id: 3,
        title: "Pregnancy Nutrition: Eating for Two",
        summary: "Essential nutrition guidelines for a healthy pregnancy.",
        readTime: "6 min read",
        category: "nutrition",
        featured: true,
        content: `
# Pregnancy Nutrition: Eating for Two

Good nutrition during pregnancy is crucial for both you and your baby's health.

## Key Nutrients During Pregnancy

### Protein (71g daily)
- Lean meats, poultry, fish
- Eggs, beans, nuts
- Dairy products

### Folate/Folic Acid (600 mcg daily)
- Leafy green vegetables
- Citrus fruits
- Fortified cereals and breads

### Iron (27 mg daily)
- Red meat, poultry
- Fish, dried beans
- Iron-fortified cereals

### Calcium (1000 mg daily)
- Dairy products
- Dark leafy greens
- Fortified foods

## Foods to Avoid
- Raw or undercooked meats
- High-mercury fish
- Unpasteurized dairy products
- Raw eggs
- Excessive caffeine
- Alcohol

## Healthy Meal Ideas
**Breakfast**: Whole grain cereal with milk and berries
**Lunch**: Grilled chicken salad with spinach and avocado
**Dinner**: Baked salmon with quinoa and steamed vegetables
**Snacks**: Greek yogurt with nuts, apple with peanut butter

Remember to stay hydrated and eat regular, balanced meals throughout the day.
        `
      }
    ],
    exercise: [
      {
        id: 4,
        title: "Safe Exercises During Pregnancy",
        summary: "Stay active and healthy with these pregnancy-safe exercises.",
        readTime: "5 min read",
        category: "exercise",
        content: `
# Safe Exercises During Pregnancy

Regular exercise during pregnancy can help you feel better and prepare your body for labor and delivery.

## Benefits of Exercise During Pregnancy
- Reduces back pain and improves posture
- Decreases risk of gestational diabetes
- Improves mood and energy levels
- Helps with better sleep
- Prepares body for labor

## Safe Exercises
### Low-Impact Cardio
- Walking
- Swimming
- Stationary cycling
- Low-impact aerobics

### Strength Training
- Light weights with proper form
- Resistance bands
- Modified push-ups
- Squats and lunges

### Flexibility and Relaxation
- Prenatal yoga
- Gentle stretching
- Pelvic floor exercises (Kegels)

## Exercises to Avoid
- Contact sports
- Activities with fall risk
- Exercises lying flat on your back (after first trimester)
- Hot yoga or exercising in hot weather
- Scuba diving

## Safety Guidelines
1. Stay hydrated
2. Avoid overheating
3. Listen to your body
4. Modify as your pregnancy progresses
5. Consult your healthcare provider before starting any exercise program

Stop exercising and contact your doctor if you experience chest pain, dizziness, headache, or vaginal bleeding.
        `
      }
    ],
    postpartum: [
      {
        id: 5,
        title: "Postpartum Recovery: The First 6 Weeks",
        summary: "What to expect during your postpartum recovery period.",
        readTime: "7 min read",
        category: "postpartum",
        featured: true,
        content: `
# Postpartum Recovery: The First 6 Weeks

The postpartum period is a time of significant physical and emotional changes as your body recovers from childbirth.

## Physical Recovery

### Week 1-2
- Vaginal bleeding (lochia) - normal for 2-6 weeks
- Uterine contractions as uterus shrinks back to normal size
- Breast engorgement if breastfeeding
- Perineal soreness (if vaginal delivery)
- Incision pain (if C-section)

### Week 3-6
- Gradual decrease in bleeding
- Energy levels slowly returning
- Joint and muscle aches may persist
- Hair loss may begin

## Emotional Changes
- "Baby blues" - mood swings, crying spells (normal for first 2 weeks)
- Anxiety about caring for baby
- Feeling overwhelmed
- Joy and excitement mixed with exhaustion

## Self-Care Tips
1. **Rest when baby sleeps**
2. **Accept help from family and friends**
3. **Eat nutritious meals and stay hydrated**
4. **Take short walks when cleared by doctor**
5. **Practice good hygiene**

## When to Call Your Doctor
- Heavy bleeding (soaking a pad in an hour)
- Signs of infection (fever, foul-smelling discharge)
- Severe mood changes lasting more than 2 weeks
- Thoughts of harming yourself or baby
- Severe headaches or vision changes

## 6-Week Checkup
Your doctor will check:
- Healing progress
- Blood pressure
- Weight
- Emotional well-being
- Contraception options

Remember, recovery takes time. Be patient with yourself and don't hesitate to ask for help when you need it.
        `
      }
    ]
  };

  useEffect(() => {
    setLoading(true);
    // Simulate loading delay
    setTimeout(() => {
      setArticles(sampleArticles[selectedCategory] || []);
      setLoading(false);
    }, 300);
  }, [selectedCategory]);

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const featuredArticles = articles.filter(article => article.featured);

  const getCategoryColor = (category) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'gray';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8">
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-8 text-center">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-3xl">📚</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Health Library
            </h2>
            <p className="text-blue-100">
              Evidence-based health information for your maternal journey
            </p>
          </div>

          <div className="p-8">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                placeholder="Search health articles and resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-4 pl-12 pr-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-lg"
              />
              <svg className="absolute left-4 top-4 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-10">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Browse by Category</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-center hover:shadow-md ${
                    selectedCategory === category.id
                      ? 'border-blue-500 bg-blue-50 shadow-md transform scale-105'
                      : 'border-gray-200 hover:border-blue-300 bg-white'
                  }`}
                >
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <div className={`text-sm font-medium ${
                    selectedCategory === category.id
                      ? 'text-blue-700'
                      : 'text-gray-700'
                  }`}>
                    {category.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Featured Articles */}
          {!searchTerm && featuredArticles.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Featured Articles</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {featuredArticles.map((article) => (
                  <div key={article.id} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                    <div className="flex items-start justify-between mb-3">
                      <span className={`px-3 py-1 text-xs rounded-full bg-${getCategoryColor(article.category)}-100 text-${getCategoryColor(article.category)}-700`}>
                        {categories.find(c => c.id === article.category)?.name}
                      </span>
                      <span className="text-sm text-gray-500">{article.readTime}</span>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">{article.title}</h4>
                    <p className="text-gray-600 mb-4">{article.summary}</p>
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Read More →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Articles List */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {searchTerm ? `Search Results (${filteredArticles.length})` : `${categories.find(c => c.id === selectedCategory)?.name} Articles`}
            </h3>
            
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-gray-500">No articles found matching your search.</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {filteredArticles.map((article) => (
                  <div key={article.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <span className={`px-3 py-1 text-xs rounded-full bg-${getCategoryColor(article.category)}-100 text-${getCategoryColor(article.category)}-700`}>
                        {categories.find(c => c.id === article.category)?.name}
                      </span>
                      <span className="text-sm text-gray-500">{article.readTime}</span>
                    </div>
                    <h4 className="text-xl font-semibold text-gray-800 mb-2">{article.title}</h4>
                    <p className="text-gray-600 mb-4">{article.summary}</p>
                    <div className="flex items-center justify-between">
                      <button className="text-blue-600 hover:text-blue-700 font-medium">
                        Read Full Article →
                      </button>
                      {user && (
                        <button className="text-gray-400 hover:text-gray-600">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}