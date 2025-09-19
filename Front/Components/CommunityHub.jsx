import { useState, useEffect } from "react";
import { useAuth } from "../src/contexts/AuthContext";
import { supabase } from "../src/lib/supabase";

export default function CommunityHub() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("feed");
  const [posts, setPosts] = useState([]);
  const [groups, setGroups] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCommunityData();
  }, []);

  const fetchCommunityData = async () => {
    try {
      // 🔄 SIMULATED DATA - Replace with real database integration later
      console.log('📊 Using simulated community data');
      
      // Use the sample data that's already defined in the component
      setPosts(samplePosts);
      setGroups(sampleGroups);

    } catch (err) {
      console.error('Error fetching community data:', err);
    } finally {
      setLoading(false);
    }
  };

  const createPost = async () => {
    if (!newPost.trim() || !user) return;

    try {
      // 🔄 SIMULATED - Replace with real database integration later
      console.log('📊 Simulating post creation:', newPost);
      
      const mockPost = {
        id: Date.now(),
        user_id: user.id,
        content: newPost,
        created_at: new Date().toISOString(),
        likes_count: 0,
        comments_count: 0,
        post_type: 'text',
        profiles: { full_name: user.email?.split('@')[0] || 'You', avatar_url: null },
        community_groups: selectedGroup !== 'all' ? 
          displayGroups.find(g => g.id.toString() === selectedGroup) : null
      };

      setPosts([mockPost, ...posts]);
      setNewPost("");
    } catch (err) {
      console.error('Error creating post:', err);
    }
  };

  const likePost = async (postId) => {
    if (!user) return;

    try {
      // Check if already liked
      const { data: existingLike } = await supabase
        .from('post_likes')
        .select('id')
        .eq('post_id', postId)
        .eq('user_id', user.id)
        .single();

      if (existingLike) {
        // Unlike
        await supabase
          .from('post_likes')
          .delete()
          .eq('post_id', postId)
          .eq('user_id', user.id);
      } else {
        // Like
        await supabase
          .from('post_likes')
          .insert([{
            post_id: postId,
            user_id: user.id
          }]);
      }

      // Update local state
      setPosts(posts.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              likes_count: existingLike ? post.likes_count - 1 : post.likes_count + 1,
              user_liked: !existingLike
            }
          : post
      ));
    } catch (err) {
      console.error('Error toggling like:', err);
    }
  };

  const joinGroup = async (groupId) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('group_members')
        .insert([{
          group_id: groupId,
          user_id: user.id
        }]);

      if (!error) {
        // Update local state
        setGroups(groups.map(group => 
          group.id === groupId 
            ? { ...group, member_count: group.member_count + 1, user_joined: true }
            : group
        ));
      }
    } catch (err) {
      console.error('Error joining group:', err);
    }
  };

  const samplePosts = [
    {
      id: 1,
      user_id: "sample1",
      content: "Just had my 20-week ultrasound and found out we're having a girl! So excited! Any tips for preparing for a daughter? 💕",
      created_at: "2024-01-15T10:30:00Z",
      likes_count: 24,
      comments_count: 8,
      post_type: "text",
      profiles: { full_name: "Sarah M.", avatar_url: null },
      community_groups: { name: "Second Trimester", color: "purple" }
    },
    {
      id: 2,
      user_id: "sample2", 
      content: "Struggling with morning sickness at 8 weeks. What helped you get through it? I can barely keep anything down 😔",
      created_at: "2024-01-15T08:15:00Z",
      likes_count: 15,
      comments_count: 12,
      post_type: "text",
      profiles: { full_name: "Emma K.", avatar_url: null },
      community_groups: { name: "First Trimester", color: "green" }
    },
    {
      id: 3,
      user_id: "sample3",
      content: "Baby is 3 months old now and I'm finally feeling like myself again! To all the new moms out there - it gets easier, I promise! 💪",
      created_at: "2024-01-14T16:45:00Z",
      likes_count: 31,
      comments_count: 5,
      post_type: "text",
      profiles: { full_name: "Dr. Lisa Chen", avatar_url: null },
      community_groups: { name: "New Moms", color: "pink" }
    }
  ];

  const sampleGroups = [
    { id: 1, name: "First Trimester", description: "Support for weeks 1-12", member_count: 1247, color: "green", user_joined: false },
    { id: 2, name: "Second Trimester", description: "Weeks 13-27 journey", member_count: 892, color: "purple", user_joined: true },
    { id: 3, name: "Third Trimester", description: "Final stretch support", member_count: 756, color: "blue", user_joined: false },
    { id: 4, name: "New Moms", description: "Postpartum support", member_count: 2103, color: "pink", user_joined: false },
    { id: 5, name: "Breastfeeding Support", description: "Tips and encouragement", member_count: 1456, color: "orange", user_joined: false },
    { id: 6, name: "Working Moms", description: "Balancing career and family", member_count: 834, color: "indigo", user_joined: false }
  ];

  // Use sample data if no real data
  const displayPosts = posts.length > 0 ? posts : samplePosts;
  const displayGroups = groups.length > 0 ? groups : sampleGroups;

  const tabs = [
    { id: "feed", name: "Community Feed", icon: "📝" },
    { id: "groups", name: "Support Groups", icon: "👥" },
    { id: "experts", name: "Ask Experts", icon: "👩‍⚕️" },
    { id: "stories", name: "Birth Stories", icon: "📖" }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-green-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-100 to-teal-100 px-6 py-5 border-b border-green-100">
          <h2 className="text-2xl font-semibold text-green-700 flex items-center gap-3">
            <span className="inline-flex items-center justify-center h-10 w-10">
              👥
            </span>
            Community Hub
            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full">DEMO</span>
          </h2>
          <p className="text-sm text-green-700/70 mt-1">
            Connect, share, and support each other on your maternal journey • Currently showing simulated data
          </p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Community Feed Tab */}
          {activeTab === "feed" && (
            <div className="space-y-6">
              {/* Create Post */}
              {user && (
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <textarea
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        placeholder="Share your thoughts, questions, or experiences..."
                        className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        rows="3"
                      />
                      <div className="flex justify-between items-center mt-3">
                        <select
                          value={selectedGroup}
                          onChange={(e) => setSelectedGroup(e.target.value)}
                          className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500"
                        >
                          <option value="all">All Community</option>
                          {displayGroups.map((group) => (
                            <option key={group.id} value={group.id}>{group.name}</option>
                          ))}
                        </select>
                        <button
                          onClick={createPost}
                          disabled={!newPost.trim()}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                        >
                          Share
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Posts */}
              <div className="space-y-6">
                {displayPosts.map((post) => (
                  <div key={post.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    {/* Post Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{post.profiles?.full_name || 'Anonymous'}</h4>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <span>{new Date(post.created_at).toLocaleDateString()}</span>
                            {post.community_groups && (
                              <>
                                <span>•</span>
                                <span className={`px-2 py-1 rounded-full text-xs bg-${post.community_groups.color}-100 text-${post.community_groups.color}-700`}>
                                  {post.community_groups.name}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Post Content */}
                    <p className="text-gray-800 mb-4 leading-relaxed">{post.content}</p>

                    {/* Post Actions */}
                    <div className="flex items-center space-x-6 text-gray-500 border-t pt-4">
                      <button
                        onClick={() => likePost(post.id)}
                        className={`flex items-center space-x-2 hover:text-green-600 transition-colors ${
                          post.user_liked ? 'text-green-600' : ''
                        }`}
                      >
                        <svg className="w-5 h-5" fill={post.user_liked ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span>{post.likes_count}</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-green-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>{post.comments_count}</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-green-600 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                        <span>Share</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Support Groups Tab */}
          {activeTab === "groups" && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Join Support Groups</h3>
                <p className="text-gray-600">Connect with others who share similar experiences and stages</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayGroups.map((group) => (
                  <div key={group.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 bg-${group.color}-100 rounded-full flex items-center justify-center`}>
                        <span className="text-xl">👥</span>
                      </div>
                      <span className={`px-3 py-1 text-xs rounded-full bg-${group.color}-100 text-${group.color}-700`}>
                        {group.member_count} members
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">{group.name}</h4>
                    <p className="text-gray-600 mb-4">{group.description}</p>
                    
                    <button
                      onClick={() => joinGroup(group.id)}
                      disabled={group.user_joined}
                      className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                        group.user_joined
                          ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                          : `bg-${group.color}-600 text-white hover:bg-${group.color}-700`
                      }`}
                    >
                      {group.user_joined ? 'Joined' : 'Join Group'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ask Experts Tab */}
          {activeTab === "experts" && (
            <div className="text-center py-12">
              <div className="mb-6">
                <span className="text-6xl">👩‍⚕️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Ask Healthcare Experts</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Get answers from verified healthcare professionals. Submit your questions and receive expert guidance.
              </p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Ask a Question
              </button>
            </div>
          )}

          {/* Birth Stories Tab */}
          {activeTab === "stories" && (
            <div className="text-center py-12">
              <div className="mb-6">
                <span className="text-6xl">📖</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Birth Stories</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Read inspiring birth stories from other mothers and share your own experience to help others.
              </p>
              <div className="space-x-4">
                <button className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition-colors">
                  Read Stories
                </button>
                <button className="border border-pink-600 text-pink-600 px-6 py-3 rounded-lg hover:bg-pink-50 transition-colors">
                  Share Your Story
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}