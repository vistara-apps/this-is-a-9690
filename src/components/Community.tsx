import React, { useState } from 'react';
import { Users, MessageCircle, Heart, Share2, Plus, TrendingUp } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface Post {
  id: string;
  author: string;
  content: string;
  upvotes: number;
  comments: number;
  timestamp: string;
  community: string;
}

const mockPosts: Post[] = [
  {
    id: '1',
    author: '0x742d...35F2',
    content: 'Just published a new DCF model for $ARB. The fundamentals look strong with increasing L2 adoption. What do you think about the 5-year projection?',
    upvotes: 24,
    comments: 8,
    timestamp: '2 hours ago',
    community: 'Arbitrum Builders'
  },
  {
    id: '2',
    author: '0x123a...89BC',
    content: 'Revenue sharing payout just hit! 🎉 Made $45 this month from community contributions. TokenFlow\'s micropayment system works flawlessly.',
    upvotes: 18,
    comments: 12,
    timestamp: '4 hours ago',
    community: 'DeFi Analytics'
  },
  {
    id: '3',
    author: '0x456d...78EF',
    content: 'Anyone else noticing unusual on-chain activity for $MATIC? The AI model is picking up some interesting patterns in the transaction data.',
    upvotes: 31,
    comments: 15,
    timestamp: '6 hours ago',
    community: 'Polygon Research'
  }
];

export function Community() {
  const [selectedCommunity, setSelectedCommunity] = useState('all');
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState(mockPosts);
  const { createSession } = usePaymentContext();

  const communities = [
    { id: 'all', name: 'All Communities', members: 1234 },
    { id: 'ethereum', name: 'Ethereum Builders', members: 456 },
    { id: 'arbitrum', name: 'Arbitrum Builders', members: 234 },
    { id: 'defi', name: 'DeFi Analytics', members: 567 },
    { id: 'polygon', name: 'Polygon Research', members: 123 },
  ];

  const handleCreatePost = () => {
    if (!newPost.trim()) return;
    
    const post: Post = {
      id: Date.now().toString(),
      author: '0x742d...35F2',
      content: newPost,
      upvotes: 0,
      comments: 0,
      timestamp: 'just now',
      community: selectedCommunity === 'all' ? 'General' : communities.find(c => c.id === selectedCommunity)?.name || 'General'
    };
    
    setPosts([post, ...posts]);
    setNewPost('');
  };

  const handleUpvote = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, upvotes: post.upvotes + 1 }
        : post
    ));
  };

  const handleJoinRevenueShare = async () => {
    try {
      await createSession();
      // Simulate joining revenue share program
      alert('Successfully joined revenue sharing program! You\'ll start earning from community contributions.');
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const filteredPosts = selectedCommunity === 'all' 
    ? posts 
    : posts.filter(post => post.community.toLowerCase().includes(selectedCommunity));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Community
          </h1>
          <p className="text-textSecondary mt-2">Connect, share insights, and earn together</p>
        </div>
        
        <button 
          onClick={handleJoinRevenueShare}
          className="px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-medium hover:shadow-glow transition-all flex items-center gap-2"
        >
          <TrendingUp className="w-4 h-4" />
          Join Revenue Share
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Communities Sidebar */}
        <div className="lg:col-span-1">
          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              Communities
            </h3>
            
            <div className="space-y-2">
              {communities.map((community) => (
                <button
                  key={community.id}
                  onClick={() => setSelectedCommunity(community.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedCommunity === community.id
                      ? 'bg-primary/20 border border-primary/30 text-primary'
                      : 'hover:bg-white/5 text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <div className="font-medium">{community.name}</div>
                  <div className="text-sm opacity-70">{community.members} members</div>
                </button>
              ))}
            </div>
            
            <button className="w-full mt-4 p-3 border border-dashed border-white/30 rounded-lg hover:bg-white/5 transition-all flex items-center justify-center gap-2 text-textSecondary hover:text-textPrimary">
              <Plus className="w-4 h-4" />
              Create Community
            </button>
          </div>
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
          {/* Create Post */}
          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4">Share Your Insights</h3>
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What's your take on the latest token trends? Share your DCF analysis or community insights..."
              className="w-full h-24 px-4 py-3 bg-surface/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
            />
            <div className="flex justify-end mt-4">
              <button
                onClick={handleCreatePost}
                disabled={!newPost.trim()}
                className="px-6 py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-medium hover:shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </div>

          {/* Posts Feed */}
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="glass-card p-6 rounded-xl hover:bg-white/5 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold">
                      {post.author.slice(2, 4).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium">{post.author}</p>
                      <p className="text-sm text-textSecondary">{post.community} • {post.timestamp}</p>
                    </div>
                  </div>
                </div>
                
                <p className="text-textPrimary mb-4 leading-relaxed">{post.content}</p>
                
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => handleUpvote(post.id)}
                    className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors"
                  >
                    <Heart className="w-4 h-4" />
                    <span>{post.upvotes}</span>
                  </button>
                  
                  <button className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </button>
                  
                  <button className="flex items-center gap-2 text-textSecondary hover:text-primary transition-colors">
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}