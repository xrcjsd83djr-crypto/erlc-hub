import { Link } from "wouter";
import { ChevronLeft, MessageCircle, Users, Heart, Share2 } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Post {
  id: number;
  author: string;
  avatar: string;
  title: string;
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
  category: "tips" | "builds" | "discussion" | "showcase";
}

export default function Community() {
  const posts: Post[] = [
    {
      id: 1,
      author: "ShadowKing",
      avatar: "SK",
      title: "Best Bank Heist Setup 2026",
      content: "After 500+ heists, I've perfected the ultimate loadout. Here's what works best...",
      likes: 342,
      comments: 28,
      timestamp: "2 hours ago",
      category: "builds",
    },
    {
      id: 2,
      author: "PoliceChief",
      avatar: "PC",
      title: "Tips for New Police Officers",
      content: "Just started playing as a cop? Here are the essential tips to get started...",
      likes: 215,
      comments: 45,
      timestamp: "4 hours ago",
      category: "tips",
    },
    {
      id: 3,
      author: "SpeedDemon",
      avatar: "SD",
      title: "Fastest Route Through Liberty County",
      content: "Discovered a new shortcut that saves 30 seconds on high-speed chases!",
      likes: 189,
      comments: 12,
      timestamp: "6 hours ago",
      category: "showcase",
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "builds":
        return "bg-blue-100 text-blue-700";
      case "tips":
        return "bg-green-100 text-green-700";
      case "showcase":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <div className="border-b border-black/10 bg-white sticky top-0 z-40">
        <div className="container max-w-7xl mx-auto px-4 py-6">
          <Link href="/">
            <a className="flex items-center gap-2 text-[#d4af37] hover:text-[#c9a227] smooth-transition mb-4">
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </a>
          </Link>
          <div className="flex items-center gap-4">
            <Users className="w-8 h-8 text-[#d4af37]" />
            <div>
              <h1 className="text-4xl font-bold">Community Hub</h1>
              <p className="text-black/60 mt-2">Connect, share, and learn from fellow players</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-4 py-12">
        {/* Create Post Button */}
        <Card className="bg-gradient-to-r from-[#d4af37]/10 to-blue-100/10 border border-[#d4af37]/20 p-6 mb-8">
          <button className="w-full text-left text-black/60 hover:text-black smooth-transition">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                <span className="text-lg font-bold">YOU</span>
              </div>
              <input
                type="text"
                placeholder="Share your ERLC experience..."
                className="flex-1 bg-transparent outline-none text-black/60 placeholder-black/40"
                disabled
              />
              <button className="luxury-button-gold">Post</button>
            </div>
          </button>
        </Card>

        {/* Posts */}
        <div className="space-y-6">
          {posts.map((post) => (
            <Card key={post.id} className="bg-white border border-black/10 p-6 luxury-hover">
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37] text-black font-bold flex items-center justify-center">
                    {post.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold">{post.author}</h3>
                    <p className="text-sm text-black/60">{post.timestamp}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
                  {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
                </span>
              </div>

              {/* Post Content */}
              <h2 className="text-xl font-bold mb-3">{post.title}</h2>
              <p className="text-black/70 mb-6">{post.content}</p>

              {/* Post Footer */}
              <div className="flex items-center gap-6 pt-4 border-t border-black/10">
                <button className="flex items-center gap-2 text-black/60 hover:text-red-600 smooth-transition">
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-black/60 hover:text-blue-600 smooth-transition">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-black/60 hover:text-[#d4af37] smooth-transition ml-auto">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Discord CTA */}
        <Card className="bg-black text-white p-8 mt-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Discord</h2>
          <p className="text-white/60 mb-6 max-w-2xl mx-auto">
            Get real-time updates, connect with thousands of players, participate in events, and access exclusive content.
          </p>
          <button className="luxury-button-gold">Join Discord Server</button>
        </Card>
      </div>
    </div>
  );
}
