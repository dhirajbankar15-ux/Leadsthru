import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScroll } from 'framer-motion';

const SEOIntelligence = () => {
  const [scanProgress, setScanProgress] = useState(0);
  const [healthScore, setHealthScore] = useState(0);
  const [activeTab, setActiveTab] = useState('technical');

  const seoMetrics = {
    technical: [
      { metric: 'Page Speed', score: 92, status: 'good' },
      { metric: 'Mobile Optimization', score: 88, status: 'good' },
      { metric: 'Core Web Vitals', score: 76, status: 'warning' },
      { metric: 'Schema Markup', score: 85, status: 'good' },
    ],
    keywords: [
      { keyword: 'AI lead generation', rank: 3, change: '+2', volume: '12K' },
      { keyword: 'marketing automation', rank: 7, change: '+1', volume: '8K' },
      { keyword: 'CRM integration', rank: 12, change: '-1', volume: '5K' },
      { keyword: 'conversion optimization', rank: 5, change: '+3', volume: '15K' },
    ],
    backlinks: [
      { domain: 'techcrunch.com', authority: 92, status: 'active' },
      { domain: 'forbes.com', authority: 89, status: 'active' },
      { domain: 'venturebeat.com', authority: 85, status: 'pending' },
      { domain: 'wired.com', authority: 87, status: 'active' },
    ]
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress(prev => (prev + 5) % 110);
      setHealthScore(prev => 75 + Math.random() * 25);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const { scrollY } = useScroll();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-emerald-500/5 to-green-500/5" />
        <div className="absolute inset-0 neural-grid opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-deep-graphite mb-6">
            AI-Powered
            <span className="block text-gradient">SEO Intelligence Engine</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Analyze website structure, technical performance, ranking opportunities, and keyword intelligence through autonomous AI systems.
          </p>
        </motion.div>

        {/* SEO Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Scanning Animation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full">
              <h3 className="text-2xl font-bold text-deep-graphite mb-6">Website Scanning</h3>
              
              <div className="relative h-64 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20 overflow-hidden">
                {/* Scanning Lines */}
                <div className="absolute inset-0">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute h-0.5 bg-gradient-to-r from-transparent via-green-500 to-transparent"
                      style={{ top: `${i * 12.5}%` }}
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>

                {/* Scan Progress */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gradient mb-2">{Math.round(scanProgress)}%</div>
                    <div className="text-sm text-gray-600">Scanning Complete</div>
                  </div>
                </div>
              </div>

              {/* Health Score */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">SEO Health Score</span>
                  <span className="text-sm font-bold text-gradient">{Math.round(healthScore)}/100</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                    animate={{ width: `${healthScore}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-6 space-y-3">
                {[
                  'Fix Technical Issues',
                  'Optimize Keywords',
                  'Build Backlinks',
                  'Improve Content'
                ].map((action, index) => (
                  <motion.button
                    key={action}
                    className="w-full p-3 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg border border-green-500/20 text-left hover:border-green-500/40 transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="text-sm text-gray-700">{action}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Center - Analysis Dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full">
              <h3 className="text-2xl font-bold text-deep-graphite mb-6">AI Analysis</h3>
              
              {/* Tabs */}
              <div className="flex space-x-2 mb-6">
                {['technical', 'keywords', 'backlinks'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                      activeTab === tab
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="space-y-4">
                {activeTab === 'technical' && seoMetrics.technical.map((item, index) => (
                  <motion.div
                    key={item.metric}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-green-500/5 to-emerald-500/5 rounded-lg border border-green-500/20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        item.status === 'good' ? 'bg-green-500' : 'bg-yellow-500'
                      }`} />
                      <span className="text-sm font-medium text-gray-700">{item.metric}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-gradient">{item.score}</span>
                      <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${item.score}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}

                {activeTab === 'keywords' && seoMetrics.keywords.map((item, index) => (
                  <motion.div
                    key={item.keyword}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-green-500/5 to-emerald-500/5 rounded-lg border border-green-500/20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-700">{item.keyword}</div>
                      <div className="text-xs text-gray-500">Volume: {item.volume}</div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-bold text-gradient">#{item.rank}</span>
                      <span className={`text-xs font-medium ${
                        item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {item.change}
                      </span>
                    </div>
                  </motion.div>
                ))}

                {activeTab === 'backlinks' && seoMetrics.backlinks.map((item, index) => (
                  <motion.div
                    key={item.domain}
                    className="flex items-center justify-between p-3 bg-gradient-to-r from-green-500/5 to-emerald-500/5 rounded-lg border border-green-500/20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-700">{item.domain}</div>
                      <div className="text-xs text-gray-500">Authority: {item.authority}</div>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                    }`}>
                      {item.status}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Recommendations */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {/* AI Recommendations */}
              <div className="premium-card p-6">
                <h4 className="text-lg font-bold text-deep-graphite mb-4">AI Recommendations</h4>
                <div className="space-y-3">
                  {[
                    'Optimize meta descriptions for target keywords',
                    'Improve page load speed by compressing images',
                    'Add internal links to boost authority',
                    'Create content around long-tail keywords'
                  ].map((rec, index) => (
                    <motion.div
                      key={rec}
                      className="p-3 bg-gradient-to-r from-green-500/5 to-emerald-500/5 rounded-lg border border-green-500/20 text-sm"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {rec}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Ranking Movement */}
              <div className="premium-card p-6">
                <h4 className="text-lg font-bold text-deep-graphite mb-4">Ranking Movement</h4>
                <div className="space-y-3">
                  {[
                    { keyword: 'AI lead gen', movement: '+5', timeframe: '7 days' },
                    { keyword: 'marketing AI', movement: '+3', timeframe: '14 days' },
                    { keyword: 'automation tools', movement: '-2', timeframe: '30 days' }
                  ].map((item, index) => (
                    <motion.div
                      key={item.keyword}
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div>
                        <div className="text-sm font-medium text-gray-700">{item.keyword}</div>
                        <div className="text-xs text-gray-500">{item.timeframe}</div>
                      </div>
                      <span className={`text-sm font-bold ${
                        item.movement.startsWith('+') ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {item.movement}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Opportunity Score */}
              <div className="premium-card p-6">
                <h4 className="text-lg font-bold text-deep-graphite mb-4">Opportunity Score</h4>
                <div className="relative">
                  <div className="text-4xl font-bold text-gradient mb-2">87%</div>
                  <div className="text-sm text-gray-600">Growth Potential</div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {[
                      { label: 'Low Competition', value: 92 },
                      { label: 'High Volume', value: 78 },
                      { label: 'Trending Up', value: 85 },
                      { label: 'Easy to Rank', value: 88 }
                    ].map((item, index) => (
                      <div key={item.label} className="text-center">
                        <div className="text-lg font-bold text-gradient">{item.value}</div>
                        <div className="text-xs text-gray-500">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, -30, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default SEOIntelligence;
