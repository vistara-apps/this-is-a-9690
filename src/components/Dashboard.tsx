import React from 'react';
import { TrendingUp, DollarSign, Users, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const mockData = [
  { name: 'Jan', value: 400, tokens: 12 },
  { name: 'Feb', value: 300, tokens: 15 },
  { name: 'Mar', value: 500, tokens: 18 },
  { name: 'Apr', value: 280, tokens: 22 },
  { name: 'May', value: 590, tokens: 28 },
  { name: 'Jun', value: 320, tokens: 35 },
];

export function Dashboard() {
  const stats = [
    { title: 'Total Models', value: '127', change: '+12%', icon: TrendingUp, color: 'text-primary' },
    { title: 'Revenue Share', value: '$2,847', change: '+23%', icon: DollarSign, color: 'text-accent' },
    { title: 'Community Members', value: '1,234', change: '+8%', icon: Users, color: 'text-green-400' },
    { title: 'Active Models', value: '45', change: '+15%', icon: Activity, color: 'text-purple-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-textSecondary mt-2">AI-powered token valuation at your fingertips</p>
        </div>
        
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-surface border border-white/10 rounded-lg hover:bg-white/5 transition-colors">
            Export Data
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-medium hover:shadow-glow transition-all">
            Create Model
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="glass-card p-6 rounded-xl hover:bg-white/10 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-textSecondary text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${stat.color}`}>{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg bg-white/5 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">Portfolio Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#a1a1aa" />
              <YAxis stroke="#a1a1aa" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(210 30% 15%)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(210 70% 55%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(210 70% 55%)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">Model Creation Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#a1a1aa" />
              <YAxis stroke="#a1a1aa" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(210 30% 15%)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="tokens" fill="hsl(30 90% 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[
            { action: 'Created DCF model for USDC', time: '2 hours ago', type: 'create' },
            { action: 'Received revenue share payout', time: '4 hours ago', type: 'payment' },
            { action: 'Joined Ethereum Builders community', time: '1 day ago', type: 'community' },
            { action: 'Updated BTC valuation model', time: '2 days ago', type: 'update' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-lg transition-colors">
              <div className={`w-2 h-2 rounded-full ${
                activity.type === 'create' ? 'bg-primary' :
                activity.type === 'payment' ? 'bg-accent' :
                activity.type === 'community' ? 'bg-green-400' : 'bg-purple-400'
              }`} />
              <div className="flex-1">
                <p className="text-textPrimary">{activity.action}</p>
                <p className="text-textSecondary text-sm">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}