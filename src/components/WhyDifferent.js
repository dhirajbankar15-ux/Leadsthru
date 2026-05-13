import React from 'react';
import { motion } from 'framer-motion';
import { useScroll } from 'framer-motion';

const WhyDifferent = () => {
  const traditionalFeatures = [
    { title: 'Manual Setup', description: 'Time-consuming manual processes', icon: '⚙️' },
    { title: 'Delayed Response', description: 'Leads go cold waiting for follow-up', icon: '⏰' },
    { title: 'Disconnected Tools', description: 'Multiple platforms create data silos', icon: '🔗' },
    { title: 'Generic Targeting', description: 'One-size-fits-all audience segments', icon: '🎯' },
    { title: 'Static Reports', description: 'Reactive analytics with delayed insights', icon: '📊' },
    { title: 'Reactive Marketing', description: 'Respond to trends after they happen', icon: '🔄' },
  ];

  const leadsthruFeatures = [
    { title: 'AI-Generated Execution', description: 'Autonomous campaign deployment', icon: '🤖' },
    { title: 'Instant Lead Engagement', description: '5-minute response guarantee', icon: '⚡' },
    { title: 'Unified AI Ecosystem', description: 'Single platform for all operations', icon: '🌐' },
    { title: 'Behavioral Targeting', description: 'Psychographic and intent-based', icon: '🧠' },
    { title: 'Predictive Intelligence', description: 'AI forecasts market movements', icon: '🔮' },
    { title: 'Autonomous Optimization', description: 'Self-improving campaigns', icon: '📈' },
  ];

  const { scrollY } = useScroll();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-500/5 via-slate-500/5 to-gray-500/5" />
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
            Most Platforms Give Data.
            <span className="block text-gradient">We Deliver Execution.</span>
          </h2>
        </motion.div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Traditional Platforms */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 bg-gradient-to-br from-red-500/5 to-orange-500/5 border-red-500/20">
              <h3 className="text-2xl font-bold text-red-600 mb-8">Traditional Platforms</h3>
              
              <div className="space-y-6">
                {traditionalFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-deep-graphite mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Negative Indicator */}
              <motion.div
                className="mt-8 p-4 bg-red-500/10 rounded-xl border border-red-500/30 text-center"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-red-600 font-bold">Limited by Manual Processes</div>
              </motion.div>
            </div>
          </motion.div>

          {/* LeadsThru AI */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="premium-card p-8 bg-gradient-to-br from-green-500/5 to-emerald-500/5 border-green-500/20">
              <h3 className="text-2xl font-bold text-green-600 mb-8">LeadsThru AI</h3>
              
              <div className="space-y-6">
                {leadsthruFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-deep-graphite mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Positive Indicator */}
              <motion.div
                className="mt-8 p-4 bg-green-500/10 rounded-xl border border-green-500/30 text-center"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="text-green-600 font-bold">Powered by AI Automation</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* VS Divider */}
        <motion.div
          className="flex items-center justify-center my-16"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full flex items-center justify-center text-white font-bold text-xl shadow-2xl">
              VS
            </div>
            <motion.div
              className="absolute inset-0 w-24 h-24 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full opacity-50 blur-xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Key Differentiators */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            {
              title: 'Autonomous Execution',
              description: 'AI handles campaign deployment, lead qualification, and optimization automatically',
              icon: '🚀',
              color: 'from-purple-500 to-pink-500'
            },
            {
              title: 'Real-Time Intelligence',
              description: 'Instant market insights and competitor tracking with predictive analytics',
              icon: '🧠',
              color: 'from-blue-500 to-cyan-500'
            },
            {
              title: 'Unified Infrastructure',
              description: 'Single platform replacing 12+ disconnected marketing tools',
              icon: '🌐',
              color: 'from-green-500 to-emerald-500'
            }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="premium-card p-8 text-center bg-gradient-to-br from-white to-gray-50"
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-2xl mx-auto mb-6`}
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
              >
                {item.icon}
              </motion.div>
              <h4 className="text-xl font-bold text-deep-graphite mb-4">{item.title}</h4>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-electric-blue/10 to-cyan-glow/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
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

export default WhyDifferent;
