import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';

const LivePlatform = () => {
  const [activeFlow, setActiveFlow] = useState(0);
  const [metrics, setMetrics] = useState({
    campaigns: 127,
    leads: 3421,
    conversion: 68,
    engagement: 92
  });

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, -50]);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        campaigns: prev.campaigns + Math.floor(Math.random() * 3),
        leads: prev.leads + Math.floor(Math.random() * 10),
        conversion: Math.min(99, prev.conversion + Math.random() * 2),
        engagement: Math.min(99, prev.engagement + Math.random() * 1)
      }));
      setActiveFlow(prev => (prev + 1) % 4);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const workflowSteps = [
    { title: 'Campaign Launch', status: 'active', icon: '🚀' },
    { title: 'Lead Generation', status: 'processing', icon: '🎯' },
    { title: 'AI Evaluation', status: 'processing', icon: '🤖' },
    { title: 'Voice AI Call', status: 'waiting', icon: '📞' },
    { title: 'SMS Trigger', status: 'waiting', icon: '💬' },
    { title: 'CRM Update', status: 'waiting', icon: '📊' },
  ];

  const liveActivities = [
    { id: 1, text: 'New lead qualified via AI Voice Receptionist', time: '2 min ago', type: 'success' },
    { id: 2, text: 'SEO scan completed for 15 keywords', time: '5 min ago', type: 'info' },
    { id: 3, text: 'Campaign "Summer Sale" launched across Meta & Google', time: '8 min ago', type: 'success' },
    { id: 4, text: 'Competitor analysis updated for 3 rivals', time: '12 min ago', type: 'info' },
    { id: 5, text: 'AI generated 12 viral content hooks', time: '15 min ago', type: 'creative' },
  ];

  return (
    <section id="platform" className="py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          style={{ y }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-deep-graphite mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            One Intelligent Platform.
            <span className="block text-gradient">Complete Market Execution.</span>
          </motion.h2>
          
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            From lead acquisition to customer engagement, every growth operation runs through one connected AI infrastructure.
          </motion.p>
        </motion.div>

        {/* Live Platform UI */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Dashboard */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-deep-graphite">Live Platform Dashboard</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full pulse-glow" />
                  <span className="text-sm text-gray-600">Live</span>
                </div>
              </div>

              {/* Workflow Visualization */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4 text-gray-700">Active Workflow</h4>
                <div className="relative">
                  <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-electric-blue to-cyan-glow" />
                  <div className="relative flex justify-between">
                    {workflowSteps.map((step, index) => (
                      <motion.div
                        key={step.title}
                        className="flex flex-col items-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <motion.div
                          className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl mb-2 ${
                            step.status === 'active' ? 'bg-gradient-to-br from-electric-blue to-cyan-glow glow-blue' :
                            step.status === 'processing' ? 'bg-gradient-to-br from-cyan-glow to-electric-blue' :
                            'bg-gray-200'
                          }`}
                          animate={step.status === 'active' ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {step.icon}
                        </motion.div>
                        <span className="text-xs text-center text-gray-600 max-w-20">{step.title}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {Object.entries(metrics).map(([key, value]) => (
                  <motion.div
                    key={key}
                    className="premium-card p-4 text-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-2xl font-bold text-gradient mb-1">
                      {key === 'conversion' || key === 'engagement' ? `${Math.round(value)}%` : value.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-600 capitalize">{key}</div>
                  </motion.div>
                ))}
              </div>

              {/* Animated Analytics */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-700">Real-Time Analytics</h4>
                <div className="space-y-3">
                  {['Campaign Performance', 'Lead Quality', 'Engagement Rate', 'Conversion Funnel'].map((metric, index) => (
                    <motion.div
                      key={metric}
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="text-sm text-gray-600">{metric}</span>
                      <div className="flex items-center space-x-2">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-electric-blue to-cyan-glow"
                            initial={{ width: 0 }}
                            animate={{ width: `${60 + Math.random() * 40}%` }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{Math.round(60 + Math.random() * 40)}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 h-full">
              <h3 className="text-2xl font-bold text-deep-graphite mb-6">Live Activity Feed</h3>
              
              <div className="space-y-4">
                <AnimatePresence>
                  {liveActivities.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      className="p-4 bg-gradient-to-r from-electric-blue/5 to-cyan-glow/5 rounded-xl border border-electric-blue/20"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          activity.type === 'success' ? 'bg-green-500' :
                          activity.type === 'info' ? 'bg-blue-500' :
                          'bg-purple-500'
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-700">{activity.text}</p>
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* AI Processing Indicator */}
              <motion.div
                className="mt-8 p-4 bg-gradient-to-r from-electric-blue/10 to-cyan-glow/10 rounded-xl border border-electric-blue/30"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full animate-ping" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-deep-graphite">AI Processing</div>
                    <div className="text-xs text-gray-600">Analyzing market trends and optimizing campaigns</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Floating Dashboard Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-32 h-32 premium-card opacity-20"
              style={{
                top: `${20 + (i * 15)}%`,
                left: `${10 + (i * 15)}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LivePlatform;
