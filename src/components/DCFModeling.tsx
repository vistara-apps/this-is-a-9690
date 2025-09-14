import React, { useState } from 'react';
import { Brain, TrendingUp, Calculator, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { usePaymentContext } from '../hooks/usePaymentContext';

const projectionData = [
  { year: 2024, value: 100, optimistic: 120, pessimistic: 80 },
  { year: 2025, value: 150, optimistic: 190, pessimistic: 110 },
  { year: 2026, value: 220, optimistic: 300, pessimistic: 140 },
  { year: 2027, value: 280, optimistic: 420, pessimistic: 160 },
  { year: 2028, value: 350, optimistic: 580, pessimistic: 200 },
];

export function DCFModeling() {
  const [tokenSymbol, setTokenSymbol] = useState('');
  const [contractAddress, setContractAddress] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasModel, setHasModel] = useState(false);
  const [isPremium, setIsPremium] = useState(false);
  const { createSession } = usePaymentContext();

  const handleGenerateModel = async () => {
    if (!tokenSymbol || !contractAddress) return;
    
    setIsGenerating(true);
    // Simulate AI model generation
    setTimeout(() => {
      setIsGenerating(false);
      setHasModel(true);
    }, 3000);
  };

  const handleUpgradeToPremium = async () => {
    try {
      await createSession();
      setIsPremium(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            DCF Modeling
          </h1>
          <p className="text-textSecondary mt-2">AI-powered discounted cash flow analysis for tokens</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-surface/50 rounded-full text-sm">
            <Brain className="w-4 h-4 text-primary" />
            <span>AI-Enhanced</span>
          </div>
          {isPremium && (
            <div className="flex items-center gap-2 px-3 py-1 bg-accent/20 rounded-full text-sm">
              <Zap className="w-4 h-4 text-accent" />
              <span>Premium</span>
            </div>
          )}
        </div>
      </div>

      {/* Model Creation Form */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Calculator className="w-5 h-5 text-primary" />
          Create New DCF Model
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Token Symbol</label>
            <input
              type="text"
              value={tokenSymbol}
              onChange={(e) => setTokenSymbol(e.target.value)}
              placeholder="e.g., ETH, BTC, USDC"
              className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Contract Address</label>
            <input
              type="text"
              value={contractAddress}
              onChange={(e) => setContractAddress(e.target.value)}
              placeholder="0x..."
              className="w-full px-4 py-3 bg-surface/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleGenerateModel}
            disabled={!tokenSymbol || !contractAddress || isGenerating}
            className="px-6 py-3 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-medium hover:shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Brain className="w-4 h-4" />
                Generate AI Model
              </>
            )}
          </button>
          
          {!isPremium && (
            <button
              onClick={handleUpgradeToPremium}
              className="px-6 py-3 border border-accent/50 text-accent rounded-lg hover:bg-accent/10 transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Unlock Premium Features
            </button>
          )}
        </div>
      </div>

      {/* Model Results */}
      {hasModel && (
        <>
          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Fair Value', value: '$285.47', change: '+12.5%', color: 'text-primary' },
              { title: 'Risk Score', value: '7.2/10', change: 'Moderate', color: 'text-accent' },
              { title: 'ROI Potential', value: '34.2%', change: '5Y Projection', color: 'text-green-400' },
              { title: 'Confidence', value: '78%', change: 'High', color: 'text-purple-400' },
            ].map((metric, index) => (
              <div key={index} className="glass-card p-6 rounded-xl">
                <h4 className="text-textSecondary text-sm mb-2">{metric.title}</h4>
                <p className="text-2xl font-bold">{metric.value}</p>
                <p className={`text-sm mt-1 ${metric.color}`}>{metric.change}</p>
              </div>
            ))}
          </div>

          {/* Projection Chart */}
          <div className="glass-card p-6 rounded-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                5-Year Valuation Projection
              </h3>
              <div className="flex gap-4 text-sm mt-2 sm:mt-0">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-primary rounded-full"></div>
                  <span>Base Case</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span>Optimistic</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <span>Pessimistic</span>
                </div>
              </div>
            </div>
            
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="year" stroke="#a1a1aa" />
                <YAxis stroke="#a1a1aa" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(210 30% 15%)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="value" stroke="hsl(210 70% 55%)" strokeWidth={3} />
                <Line type="monotone" dataKey="optimistic" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="pessimistic" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* AI Insights */}
          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" />
              AI-Generated Insights
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                <h4 className="font-medium text-primary mb-2">Strong Fundamentals</h4>
                <p className="text-textSecondary">The token shows consistent growth patterns with strong on-chain metrics including increasing transaction volume and holder distribution.</p>
              </div>
              
              <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                <h4 className="font-medium text-accent mb-2">Market Opportunity</h4>
                <p className="text-textSecondary">Current market conditions suggest potential upside, with decreasing supply inflation and increasing institutional adoption.</p>
              </div>
              
              {isPremium && (
                <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                  <h4 className="font-medium text-purple-400 mb-2">Premium: Risk Factors</h4>
                  <p className="text-textSecondary">Monitor regulatory developments and potential market volatility. Consider dollar-cost averaging for optimal entry points.</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}