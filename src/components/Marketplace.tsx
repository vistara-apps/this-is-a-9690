import React, { useState } from 'react';
import { ShoppingBag, Star, Filter, Search, Eye, Download } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface MarketplaceModel {
  id: string;
  title: string;
  description: string;
  creator: string;
  price: string;
  rating: number;
  downloads: number;
  category: string;
  tags: string[];
  isPremium: boolean;
}

const mockModels: MarketplaceModel[] = [
  {
    id: '1',
    title: 'DeFi Protocol Valuation Model',
    description: 'Comprehensive DCF model specifically designed for DeFi protocols with revenue streams from fees, staking, and governance.',
    creator: '0x742d...35F2',
    price: '$0.05',
    rating: 4.8,
    downloads: 234,
    category: 'DeFi',
    tags: ['Uniswap', 'Aave', 'Protocol'],
    isPremium: true
  },
  {
    id: '2',
    title: 'Layer 2 Scaling Solution Analysis',
    description: 'Advanced model for evaluating L2 tokens based on transaction volume, TVL, and adoption metrics.',
    creator: '0x123a...89BC',
    price: '$0.03',
    rating: 4.6,
    downloads: 189,
    category: 'Infrastructure',
    tags: ['Arbitrum', 'Polygon', 'L2'],
    isPremium: false
  },
  {
    id: '3',
    title: 'NFT Marketplace Token Model',
    description: 'Specialized DCF framework for NFT marketplace tokens incorporating royalty revenues and trading volumes.',
    creator: '0x456d...78EF',
    price: '$0.07',
    rating: 4.9,
    downloads: 156,
    category: 'NFT',
    tags: ['OpenSea', 'Blur', 'Marketplace'],
    isPremium: true
  },
  {
    id: '4',
    title: 'Gaming Token Economics Model',
    description: 'Complete framework for valuing gaming tokens with play-to-earn mechanics and in-game utility.',
    creator: '0x789g...12HI',
    price: '$0.04',
    rating: 4.7,
    downloads: 203,
    category: 'Gaming',
    tags: ['P2E', 'Gaming', 'Utility'],
    isPremium: false
  }
];

export function Marketplace() {
  const [models, setModels] = useState(mockModels);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const { createSession } = usePaymentContext();

  const categories = ['all', 'DeFi', 'Infrastructure', 'NFT', 'Gaming'];

  const handlePurchaseModel = async (modelId: string) => {
    try {
      await createSession();
      // Simulate successful purchase
      alert('Model purchased successfully! Check your downloads section.');
    } catch (error) {
      console.error('Purchase failed:', error);
    }
  };

  const filteredModels = models
    .filter(model => 
      (selectedCategory === 'all' || model.category === selectedCategory) &&
      (model.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
       model.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
       model.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'price':
          return parseFloat(a.price.slice(1)) - parseFloat(b.price.slice(1));
        case 'downloads':
          return b.downloads - a.downloads;
        default:
          return b.downloads - a.downloads;
      }
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Marketplace
          </h1>
          <p className="text-textSecondary mt-2">Discover and share AI-powered DCF models</p>
        </div>
        
        <button className="px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-medium hover:shadow-glow transition-all">
          Publish Model
        </button>
      </div>

      {/* Filters and Search */}
      <div className="glass-card p-6 rounded-xl">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-textSecondary" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search models, creators, tags..."
              className="w-full pl-10 pr-4 py-3 bg-surface/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
          
          <div className="flex gap-3 flex-wrap">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-surface/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary/50 transition-all"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-surface/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary/50 transition-all"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price">Price: Low to High</option>
              <option value="downloads">Most Downloaded</option>
            </select>
          </div>
        </div>
      </div>

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModels.map((model) => (
          <div key={model.id} className="glass-card p-6 rounded-xl hover:bg-white/5 transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${model.isPremium ? 'bg-accent' : 'bg-primary'}`} />
                <span className="text-sm text-textSecondary">{model.category}</span>
                {model.isPremium && (
                  <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">Premium</span>
                )}
              </div>
              <span className="text-lg font-bold text-primary">{model.price}</span>
            </div>
            
            <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
              {model.title}
            </h3>
            
            <p className="text-textSecondary text-sm mb-4 leading-relaxed">
              {model.description}
            </p>
            
            <div className="flex flex-wrap gap-1 mb-4">
              {model.tags.map((tag, index) => (
                <span key={index} className="px-2 py-1 bg-surface/50 text-xs rounded text-textSecondary">
                  #{tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-textSecondary">
                by {model.creator}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-accent fill-current" />
                  <span>{model.rating}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Download className="w-4 h-4" />
                  <span>{model.downloads}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 transition-all flex items-center justify-center gap-2">
                <Eye className="w-4 h-4" />
                Preview
              </button>
              <button
                onClick={() => handlePurchaseModel(model.id)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-medium hover:shadow-glow transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-xl text-center">
          <div className="text-2xl font-bold text-primary mb-2">127</div>
          <div className="text-textSecondary">Total Models</div>
        </div>
        <div className="glass-card p-6 rounded-xl text-center">
          <div className="text-2xl font-bold text-accent mb-2">$2,847</div>
          <div className="text-textSecondary">Total Revenue</div>
        </div>
        <div className="glass-card p-6 rounded-xl text-center">
          <div className="text-2xl font-bold text-green-400 mb-2">4.7★</div>
          <div className="text-textSecondary">Avg Rating</div>
        </div>
      </div>
    </div>
  );
}