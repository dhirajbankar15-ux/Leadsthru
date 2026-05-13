import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScroll } from 'framer-motion';

const PlatformSystems = () => {
  const [activeSystem, setActiveSystem] = useState(0);
  const [connectionLines, setConnectionLines] = useState([]);

  const systems = [
    {
      title: 'AI Campaign Engine',
      icon: '🚀',
      description: 'Generate and launch campaigns across Meta, Google, LinkedIn, and Instagram',
      features: ['Audience Targeting', 'Budget Distribution', 'Creative Recommendations', 'Behavioral Targeting'],
      color: 'from-electric-blue to-cyan-glow'
    },
    {
      title: 'Voice AI & Conversational Automation',
      icon: '🎤',
      description: 'Instantly engage leads using AI voice calls, SMS, and smart routing',
      features: ['AI Voice Calls', 'Conversational SMS', 'Smart Routing', 'Appointment Scheduling'],
      color: 'from-purple-ai to-electric-blue'
    },
    {
      title: 'SEO Intelligence Engine',
      icon: '🔍',
      description: 'Deep scan websites for technical SEO problems and ranking opportunities',
      features: ['Technical SEO', 'Keyword Opportunities', 'Page Performance', 'Content Optimization'],
      color: 'from-cyan-glow to-purple-ai'
    },
    {
      title: 'AI Competitor Intelligence',
      icon: '🎯',
      description: 'Track competitor campaigns, market positioning, and audience shifts',
      features: ['Campaign Tracking', 'Market Analysis', 'Audience Shifts', 'Strategic Movements'],
      color: 'from-electric-blue to-purple-ai'
    },
    {
      title: 'AI Creative Studio',
      icon: '🎨',
      description: 'Generate conversion-focused creatives, social content, and video campaigns',
      features: ['Ad Creatives', 'Viral Hooks', 'Video Ads', 'AI Copywriting'],
      color: 'from-purple-ai to-cyan-glow'
    },
    {
      title: 'Audience Intelligence AI',
      icon: '👥',
      description: 'Build advanced targeting using demographic, psychographic, and behavioral data',
      features: ['Demographic Data', 'Psychographic Signals', 'Buying Behavior', 'Intent Prediction'],
      color: 'from-cyan-glow to-electric-blue'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSystem(prev => (prev + 1) % systems.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const { scrollY } = useScroll();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 via-cyan-glow/5 to-purple-ai/5" />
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
            One AI Infrastructure.
            <span className="block text-gradient">Multiple Growth Systems.</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            LeadsThru AI connects acquisition, engagement, optimization, analytics, and automation into one intelligent ecosystem.
          </p>
        </motion.div>

        {/* Interactive System Visualization */}
        <div className="relative h-[400px] mb-8">
          {/* System Nodes */}
          <div className="flex justify-center items-center gap-6 pt-8">
            {systems.map((system, index) => (
              <motion.div
                key={system.title}
                className="w-32 h-32 flex-shrink-0"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: activeSystem === index ? 1 : 0.7,
                  scale: activeSystem === index ? 1.1 : 1
                }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.15, zIndex: 10 }}
                onClick={() => setActiveSystem(index)}
              >
                <div className={`premium-glass-panel h-full flex flex-col items-center justify-center p-3 cursor-pointer ${activeSystem === index ? 'ring-2 ring-electric-blue/50' : ''}`}>
                  <div className={`text-3xl mb-1 bg-gradient-to-br ${system.color} bg-clip-text text-transparent`}>
                    {system.icon}
                  </div>
                  <div className="text-xs font-bold text-deep-graphite text-center mb-1">
                    {system.title}
                  </div>
                  <div className="text-xs text-gray-600 text-center line-clamp-2">
                    {system.description}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* AI Core Below Tabs */}
          <motion.div
            className="flex justify-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="w-40 h-40 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full flex items-center justify-center shadow-2xl">
              <div className="text-white font-bold text-2xl text-center">AI CORE</div>
            </div>
          </motion.div>
        </div>

        {/* Active System Details */}
        <motion.div
          className="premium-glass-panel p-8 mb-8"
          key={activeSystem}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-start space-x-6">
            <div className={`text-6xl bg-gradient-to-br ${systems[activeSystem].color} bg-clip-text text-transparent`}>
              {systems[activeSystem].icon}
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-deep-graphite mb-4">
                {systems[activeSystem].title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {systems[activeSystem].description}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {systems[activeSystem].features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-electric-blue to-cyan-glow rounded-full" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Integration Benefits */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            {
              title: 'Unified Intelligence',
              description: 'All systems share data and insights for optimal performance',
              icon: '🧠'
            },
            {
              title: 'Autonomous Execution',
              description: 'AI handles campaign deployment, optimization, and scaling automatically',
              icon: '⚡'
            },
            {
              title: 'Predictive Optimization',
              description: 'Machine learning continuously improves performance across all channels',
              icon: '📈'
            }
          ].map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="premium-glass-panel p-6 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h4 className="text-lg font-bold text-deep-graphite mb-3">{benefit.title}</h4>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-to-br from-electric-blue/10 to-cyan-glow/10 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-ai/10 to-electric-blue/10 rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  );
};

export default PlatformSystems;
