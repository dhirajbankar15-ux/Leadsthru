import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';

const CompetitorIntelligence = () => {
  const [activeRadar, setActiveRadar] = useState(0);
  const [marketHeat, setMarketHeat] = useState(75);
  const [trendPulse, setTrendPulse] = useState(0);

  const competitors = [
    { name: 'Competitor A', spend: '$45K', growth: '+12%', position: { x: 30, y: 40 } },
    { name: 'Competitor B', spend: '$32K', growth: '+8%', position: { x: 70, y: 30 } },
    { name: 'Competitor C', spend: '$28K', growth: '-3%', position: { x: 50, y: 70 } },
    { name: 'Competitor D', spend: '$51K', growth: '+15%', position: { x: 20, y: 60 } },
  ];

  const trends = [
    { name: 'Video Content', value: 85, trend: 'up' },
    { name: 'AI Automation', value: 92, trend: 'up' },
    { name: 'Voice Search', value: 67, trend: 'up' },
    { name: 'Social Commerce', value: 78, trend: 'down' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRadar(prev => (prev + 1) % 360);
      setMarketHeat(prev => 60 + Math.random() * 40);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const { scrollY } = useScroll();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-purple-500/5" />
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
            Know What the Market Is Doing
            <span className="block text-gradient">Before Your Competitors Do</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Monitor market movements, campaign strategies, audience trends, and competitive positioning through real-time AI intelligence.
          </p>
        </motion.div>

        {/* Intelligence Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Radar System */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full">
              <h3 className="text-2xl font-bold text-deep-graphite mb-6">Market Intelligence Radar</h3>
              
              <div className="relative h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20 overflow-hidden">
                {/* Radar Grid */}
                <svg className="absolute inset-0 w-full h-full">
                  {[...Array(5)].map((_, i) => (
                    <circle
                      key={i}
                      cx="50%"
                      cy="50%"
                      r={`${20 + i * 15}%`}
                      fill="none"
                      stroke="rgba(147, 51, 234, 0.2)"
                      strokeWidth="1"
                    />
                  ))}
                  {[...Array(8)].map((_, i) => (
                    <line
                      key={i}
                      x1="50%"
                      y1="50%"
                      x2={`${50 + 40 * Math.cos((i * 45 * Math.PI) / 180)}%`}
                      y2={`${50 + 40 * Math.sin((i * 45 * Math.PI) / 180)}%`}
                      stroke="rgba(147, 51, 234, 0.2)"
                      strokeWidth="1"
                    />
                  ))}
                </svg>

                {/* Rotating Radar */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: activeRadar }}
                  style={{ transformOrigin: 'center' }}
                >
                  <div className="absolute top-1/2 left-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent origin-left" />
                </motion.div>

                {/* Competitor Positions */}
                {competitors.map((competitor, index) => (
                  <motion.div
                    key={competitor.name}
                    className="absolute w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg"
                    style={{
                      left: `${competitor.position.x}%`,
                      top: `${competitor.position.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ scale: 1.2 }}
                  >
                    {competitor.name.split(' ')[1]}
                  </motion.div>
                ))}

                {/* Center Point */}
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 pulse-glow" />
              </div>

              {/* Competitor Stats */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                {competitors.map((competitor, index) => (
                  <motion.div
                    key={competitor.name}
                    className="p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="font-semibold text-deep-graphite">{competitor.name}</div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-sm text-gray-600">{competitor.spend}</span>
                      <span className={`text-sm font-medium ${
                        competitor.growth.startsWith('+') ? 'text-green-500' : 'text-red-500'
                      }`}>
                        {competitor.growth}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Trend Analysis */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Market Heat */}
            <div className="premium-card p-6">
              <h4 className="text-lg font-bold text-deep-graphite mb-4">Market Heat Index</h4>
              <div className="relative">
                <div className="text-4xl font-bold text-gradient mb-2">{Math.round(marketHeat)}°</div>
                <div className="text-sm text-gray-600">Competition Level</div>
                <div className="mt-4 h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                    animate={{ width: `${marketHeat}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>
            </div>

            {/* Trend Pulse */}
            <div className="premium-card p-6">
              <h4 className="text-lg font-bold text-deep-graphite mb-4">Trend Pulse</h4>
              <div className="space-y-3">
                {trends.map((trend, index) => (
                  <motion.div
                    key={trend.name}
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="text-sm text-gray-700">{trend.name}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                          initial={{ width: 0 }}
                          animate={{ width: `${trend.value}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                        />
                      </div>
                      <motion.div
                        className={`w-4 h-4 rounded-full flex items-center justify-center ${
                          trend.trend === 'up' ? 'bg-green-500' : 'bg-red-500'
                        }`}
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      >
                        <span className="text-white text-xs">
                          {trend.trend === 'up' ? '↑' : '↓'}
                        </span>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Intelligence Feed */}
            <div className="premium-card p-6">
              <h4 className="text-lg font-bold text-deep-graphite mb-4">Intelligence Feed</h4>
              <div className="space-y-3">
                {[
                  'Competitor A launched new video campaign',
                  'Market shift toward AI automation detected',
                  'New keyword opportunities identified',
                  'Seasonal trend analysis updated'
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    className="p-3 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-lg border border-purple-500/20 text-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-2xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -30, 0],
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

export default CompetitorIntelligence;
