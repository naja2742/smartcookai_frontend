import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Plus,
  ChefHat,
  Clock3,
  Flame,
  Users,
  Star,
  Image,
  Send,
  Trophy,
  TrendingUp,
} from "lucide-react";
import { communityService, mediaUrl } from "../api/services";
import { useAuth } from "../context/AuthContext";

const TOP_CREATORS = [
  { name: "Chef Olivia", followers: "12.5k", recipes: 143 },
  { name: "Marcus Grill", followers: "9.8k", recipes: 98 },
  { name: "Emma Cook", followers: "7.2k", recipes: 87 },
];

export default function Community() {
  const { isAuthenticated } = useAuth();
  const [posts, setPosts] = useState([]);
  const [postTitle, setPostTitle] = useState("");
  const [postText, setPostText] = useState("");
  const [posting, setPosting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await communityService.getPosts();
        setPosts(res.data);
      } catch (err) {
        setError("Failed to load posts");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleCreatePost = async () => {
    if (!isAuthenticated) {
      alert("Please sign in to post");
      return;
    }

    if (!postText.trim()) {
      alert("Please enter some text");
      return;
    }

    try {
      setPosting(true);
      await communityService.createPost({
        title: postTitle.trim() || postText.trim().slice(0, 80),
        description: postText,
      });
      setPostTitle("");
      setPostText("");
      const res = await communityService.getPosts();
      setPosts(res.data);
    } catch (err) {
      alert("Failed to create post");
      console.error(err);
    } finally {
      setPosting(false);
    }
  };

  const handleLike = async (postId) => {
    if (!isAuthenticated) {
      alert("Please sign in to like posts");
      return;
    }

    try {
      await communityService.likePost(postId);
      // Refresh posts to update like counts
      const res = await communityService.getPosts();
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (postId) => {
    if (!isAuthenticated) {
      alert("Please sign in to comment");
      return;
    }

    const text = prompt("Enter your comment:");
    if (!text || !text.trim()) return;

    try {
      await communityService.commentOnPost(postId, text);
      // Refresh posts to update comment counts
      const res = await communityService.getPosts();
      setPosts(res.data);
    } catch (err) {
      alert("Failed to add comment");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-red-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 text-center">

          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-red-100 text-red-600 font-bold text-xs sm:text-sm">
            <Users size={16} sm:size={18} />
            FOOD COMMUNITY
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mt-6 sm:mt-8">
            Share Your <span className="text-red-600">Cooking Journey</span>
          </h1>

          <p className="text-gray-600 mt-4 sm:mt-6 text-base sm:text-lg max-w-2xl mx-auto">
            Discover recipes, share your creations, and connect with food lovers worldwide.
          </p>

          {/* STATS */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-6 sm:mt-10">
            <div className="bg-white border border-gray-200 rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-sm">
              <div className="text-2xl sm:text-3xl font-bold text-red-600">25k+</div>
              <div className="text-xs sm:text-sm text-gray-500">Active Members</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-sm">
              <div className="text-2xl sm:text-3xl font-bold text-red-500">120k+</div>
              <div className="text-xs sm:text-sm text-gray-500">Recipes Shared</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl px-6 sm:px-8 py-4 sm:py-5 shadow-sm">
              <div className="text-2xl sm:text-3xl font-bold text-red-700">1M+</div>
              <div className="text-xs sm:text-sm text-gray-500">Community Likes</div>
            </div>
          </div>

        </div>
      </section>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-10">

        {/* LEFT */}
        <aside className="space-y-6 sm:space-y-8 hidden lg:block">

          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-5">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600 text-white rounded-xl sm:rounded-2xl flex items-center justify-center">
                <ChefHat size={20} sm:size={24} />
              </div>

              <div>
                <h3 className="font-bold text-base sm:text-lg">Food Lovers</h3>
                <p className="text-gray-500 text-xs sm:text-sm">Join the community</p>
              </div>
            </div>

            <button className="w-full py-2.5 sm:py-3 bg-red-600 text-white rounded-xl sm:rounded-2xl font-bold hover:bg-red-700 transition-colors text-sm sm:text-base">
              Join Now
            </button>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-3 sm:mb-4 text-red-600">
              <TrendingUp size={16} sm:size={20} />
              <h3 className="font-bold text-sm sm:text-base">Trending Topics</h3>
            </div>

            <div className="space-y-2 sm:space-y-3">
              {["#GrilledChicken", "#PastaLovers", "#HealthyMeals", "#Seafood", "#QuickRecipes"].map((tag, i) => (
                <button
                  key={i}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-50 rounded-xl sm:rounded-2xl hover:bg-red-50 hover:text-red-600 transition-colors font-medium text-xs sm:text-sm"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* FEED */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-8 col-span-1 lg:col-span-2">

          {/* CREATE POST */}
          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
            <input
              type="text"
              placeholder="Post title (optional)"
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              className="w-full mb-3 p-3 border border-gray-200 rounded-xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 text-sm sm:text-base"
            />
            <textarea
              placeholder="Share your cooking experience..."
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              className="w-full h-24 sm:h-28 p-3 sm:p-4 border border-gray-200 rounded-xl sm:rounded-2xl outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 resize-none transition-all text-sm sm:text-base"
            />

            <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 mt-3 sm:mt-4">
              <div className="flex gap-2 sm:gap-3">
                <button className="p-2 sm:p-3 bg-gray-100 rounded-xl hover:bg-red-100 hover:text-red-600 transition-colors">
                  <Image size={16} sm:size={20} />
                </button>
                <button className="p-2 sm:p-3 bg-gray-100 rounded-xl hover:bg-red-100 hover:text-red-600 transition-colors">
                  <Plus size={16} sm:size={20} />
                </button>
              </div>

              <button
                onClick={handleCreatePost}
                disabled={posting}
                className="px-5 sm:px-6 py-2.5 sm:py-3 bg-red-600 text-white rounded-xl sm:rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors text-sm sm:text-base disabled:opacity-60"
              >
                <Send size={14} sm:size={16} />
                {posting ? "Posting..." : "Post"}
              </button>
            </div>
          </div>

          {/* POSTS */}
          {loading ? (
            <div className="space-y-6">
              {[1, 2].map((item) => (
                <div key={item} className="h-96 bg-gray-100 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-100 text-red-600 rounded-3xl p-6 text-center">
              {error}
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-gray-50 rounded-3xl p-10 text-center">
              <h2 className="text-xl font-bold mb-2">No posts yet</h2>
              <p className="text-gray-500">Be the first to share your cooking experience!</p>
            </div>
          ) : (
            posts.map((post) => (
              <motion.div
                key={post.id}
                whileHover={{ y: -4 }}
                className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="p-5 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-red-600 font-bold">
                      {post.user_name?.[0] || "U"}
                    </div>
                    <div>
                      <h4 className="font-bold">{post.user_name || "User"}</h4>
                      <p className="text-gray-500 text-sm">
                        {new Date(post.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <button className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                    <Bookmark />
                  </button>
                </div>

                {post.image && (
                  <img
                    src={mediaUrl(post.image)}
                    className="w-full h-96 object-cover"
                    alt={post.title}
                  />
                )}

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold">{post.title}</h3>
                  <p className="text-gray-600">{post.description}</p>

                  <div className="flex gap-6 text-gray-600">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center gap-2 hover:text-red-600 transition-colors ${
                        post.is_liked ? "text-red-600" : ""
                      }`}
                    >
                      <Heart fill={post.is_liked ? "currentColor" : "none"} />
                      {post.likes_count}
                    </button>

                    <button
                      onClick={() => handleComment(post.id)}
                      className="flex items-center gap-2 hover:text-red-600 transition-colors"
                    >
                      <MessageCircle /> {post.comments_count}
                    </button>

                    <button className="flex items-center gap-2 hover:text-red-600 transition-colors">
                      <Share2 /> Share
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* RIGHT */}
        <aside className="space-y-6 sm:space-y-8 hidden lg:block">

          <div className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-4 sm:mb-6 text-yellow-500">
              <Trophy size={16} sm:size={20} />
              <h3 className="font-bold text-sm sm:text-base">Top Creators</h3>
            </div>

            {TOP_CREATORS.map((c, i) => (
              <div key={i} className="flex justify-between bg-gray-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl mb-2 sm:mb-3 hover:bg-gray-100 transition-colors">
                <div>
                  <h4 className="font-bold text-xs sm:text-sm">{c.name}</h4>
                  <p className="text-gray-500 text-xs">{c.followers}</p>
                </div>

                <div className="text-red-600 font-bold text-xs sm:text-sm">{c.recipes}</div>
              </div>
            ))}
          </div>

          <div className="bg-red-600 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 hover:bg-red-700 transition-colors">
            <Star className="mb-2 sm:mb-3" size={20} sm:size={24} />
            <h3 className="text-lg sm:text-xl font-bold">Weekly Challenge</h3>
            <p className="text-xs sm:text-sm mt-2 text-red-100">
              Create your best recipe and win rewards.
            </p>

            <button className="mt-3 sm:mt-4 w-full bg-white text-red-600 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-bold hover:bg-gray-100 transition-colors text-sm sm:text-base">
              Participate
            </button>
          </div>

        </aside>

      </div>
    </div>
  );
}