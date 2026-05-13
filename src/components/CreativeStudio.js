import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScroll } from 'framer-motion';

const CreativeStudio = () => {
  const [activePreview, setActivePreview] = useState(0);
  const [viralScore, setViralScore] = useState(0);
  const [renderProgress, setRenderProgress] = useState(0);

  const creativeTypes = [
    { name: 'Video Ads', icon: '🎬', color: 'from-red-500 to-orange-500' },
    { name: 'Social Posts', icon: '📱', color: 'from-blue-500 to-cyan-500' },
    { name: 'Ad Copy', icon: '✍️', color: 'from-purple-500 to-pink-500' },
    { name: 'Banners', icon: '🖼️', color: 'from-green-500 to-emerald-500' },
  ];

  const previews = [
    { title: 'Summer Campaign', type: 'Video Ad', score: 94 },
    { title: 'Product Launch', type: 'Social Post', score: 87 },
    { title: 'Brand Story', type: 'Video Ad', score: 91 },
    { title: 'Holiday Special', type: 'Banner', score: 88 },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePreview(prev => (prev + 1) % previews.length);
      setViralScore(prev => 70 + Math.random() * 30);
      setRenderProgress(prev => (prev + 10) % 110);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const { scrollY } = useScroll();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-orange-500/5 to-rose-500/5" />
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
            Create Campaign Assets at
            <span className="block text-gradient">Production Speed</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Generate ad creatives, social content, video advertisements, viral hooks, and AI copy instantly.
          </p>
        </motion.div>

        {/* Creative Studio Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Creative Types */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full">
              <h3 className="text-2xl font-bold text-deep-graphite mb-6">AI Creative Generator</h3>
              
              <div className="space-y-4">
                {creativeTypes.map((type, index) => (
                  <motion.div
                    key={type.name}
                    className="p-4 bg-gradient-to-r from-rose-500/10 to-orange-500/10 rounded-xl border border-rose-500/20 cursor-pointer hover:border-rose-500/40 transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${type.color} rounded-xl flex items-center justify-center text-2xl`}>
                        {type.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-deep-graphite">{type.name}</h4>
                        <p className="text-sm text-gray-600">AI-generated content</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Generate Button */}
              <motion.button
                className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-rose-500 to-orange-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Generate New Creative
              </motion.button>
            </div>
          </motion.div>

          {/* Center - Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full">
              <h3 className="text-2xl font-bold text-deep-graphite mb-6">Live Preview</h3>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreview}
                  className="relative h-64 bg-gradient-to-br from-rose-500/20 to-orange-500/20 rounded-2xl border border-rose-500/30 overflow-hidden"
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -90 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🎬</div>
                      <div className="font-semibold text-deep-graphite">{previews[activePreview].title}</div>
                      <div className="text-sm text-gray-600">{previews[activePreview].type}</div>
                    </div>
                  </div>
                  
                  {/* Viral Score Overlay */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
                    <span className="text-white text-xs font-bold">{previews[activePreview].score}% Viral</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Viral Score Indicator */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Viral Score</span>
                  <span className="text-sm font-bold text-gradient">{Math.round(viralScore)}%</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                    animate={{ width: `${viralScore}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
              </div>

              {/* Creative Options */}
              <div className="mt-6 space-y-3">
                {['Optimize for Engagement', 'Add Brand Elements', 'Generate Variations'].map((option, index) => (
                  <motion.div
                    key={option}
                    className="flex items-center space-x-3 p-3 bg-gradient-to-r from-rose-500/5 to-orange-500/5 rounded-lg border border-rose-500/20"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-4 h-4 bg-gradient-to-br from-rose-500 to-orange-500 rounded-full" />
                    <span className="text-sm text-gray-700">{option}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Analytics */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {/* Rendering Progress */}
              <div className="premium-card p-6">
                <h4 className="text-lg font-bold text-deep-graphite mb-4">AI Rendering</h4>
                <div className="relative">
                  <div className="text-3xl font-bold text-gradient mb-2">{Math.round(renderProgress)}%</div>
                  <div className="text-sm text-gray-600 mb-3">Creative Generation</div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-rose-500 to-orange-500"
                      animate={{ width: `${renderProgress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="premium-card p-6">
                <h4 className="text-lg font-bold text-deep-graphite mb-4">Performance Metrics</h4>
                <div className="space-y-3">
                  {[
                    { metric: 'Engagement Rate', value: 92, color: 'from-blue-500 to-cyan-500' },
                    { metric: 'Click-Through Rate', value: 78, color: 'from-purple-500 to-pink-500' },
                    { metric: 'Conversion Rate', value: 85, color: 'from-green-500 to-emerald-500' },
                    { metric: 'Share Rate', value: 88, color: 'from-rose-500 to-orange-500' }
                  ].map((item, index) => (
                    <motion.div
                      key={item.metric}
                      className="space-y-2"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-700">{item.metric}</span>
                        <span className="text-sm font-bold text-gradient">{item.value}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${item.color}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Recent Creations */}
              <div className="premium-card p-6">
                <h4 className="text-lg font-bold text-deep-graphite mb-4">Recent Creations</h4>
                <div className="space-y-3">
                  {[
                    'Product Demo Video',
                    'Instagram Story Pack',
                    'Facebook Carousel',
                    'YouTube Thumbnail'
                  ].map((creation, index) => (
                    <motion.div
                      key={creation}
                      className="flex items-center space-x-3 p-2 bg-gradient-to-r from-rose-500/5 to-orange-500/5 rounded-lg"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-orange-500 rounded-lg flex items-center justify-center text-white text-xs">
                        🎨
                      </div>
                      <span className="text-sm text-gray-700">{creation}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-rose-500/10 to-orange-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default CreativeStudio;
