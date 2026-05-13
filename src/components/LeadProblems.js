import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScroll } from 'framer-motion';

const LeadProblems = () => {
  const [hoveredProblem, setHoveredProblem] = useState(null);

  const problems = [
    {
      title: 'Leads Contacted Too Late',
      description: 'Response time directly impacts conversion probability',
      impact: '80% of leads go cold within 5 minutes',
      icon: '⏰',
      color: 'from-red-500 to-orange-500',
      warning: true
    },
    {
      title: 'Disconnected Marketing Tools',
      description: 'Data silos prevent unified customer insights',
      impact: 'Teams lose 30% of efficiency to tool switching',
      icon: '🔌',
      color: 'from-orange-500 to-yellow-500',
      warning: true
    },
    {
      title: 'Slow Campaign Creation',
      description: 'Manual campaign setup delays market opportunities',
      impact: 'Average campaign takes 2 weeks to launch',
      icon: '🐌',
      color: 'from-yellow-500 to-amber-500',
      warning: true
    },
    {
      title: 'Inconsistent Follow-ups',
      description: 'Manual processes lead to missed engagement opportunities',
      impact: '60% of leads receive no follow-up',
      icon: '❌',
      color: 'from-amber-500 to-red-500',
      warning: true
    },
    {
      title: 'Weak Targeting',
      description: 'Generic audience segments reduce conversion efficiency',
      impact: 'Poor targeting wastes 40% of ad spend',
      icon: '🎯',
      color: 'from-red-500 to-pink-500',
      warning: true
    },
    {
      title: 'Poor Audience Intelligence',
      description: 'Limited behavioral data prevents personalization',
      impact: 'Generic content performs 50% worse',
      icon: '📊',
      color: 'from-pink-500 to-purple-500',
      warning: true
    },
    {
      title: 'Manual Workflows',
      description: 'Human processes create bottlenecks and errors',
      impact: 'Manual tasks consume 70% of team time',
      icon: '👤',
      color: 'from-purple-500 to-indigo-500',
      warning: true
    },
    {
      title: 'Reactive Optimization',
      description: 'Delayed analysis prevents proactive improvements',
      impact: 'Reactive optimization misses 60% of opportunities',
      icon: '🔄',
      color: 'from-indigo-500 to-blue-500',
      warning: true
    },
    {
      title: 'SEO Blind Spots',
      description: 'Technical issues prevent organic traffic growth',
      impact: 'SEO problems cost 35% of potential traffic',
      icon: '🔍',
      color: 'from-blue-500 to-cyan-500',
      warning: true
    },
    {
      title: 'Fragmented Analytics',
      description: 'Disconnected metrics prevent holistic optimization',
      impact: 'Data fragmentation reduces insights by 45%',
      icon: '📈',
      color: 'from-cyan-500 to-teal-500',
      warning: true
    }
  ];

  const { scrollY } = useScroll();

  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-br from-gray-900 to-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-orange-500/5 to-gray-900/5" />
        <div className="absolute inset-0 neural-grid opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 cursor-pointer">
            Most Businesses Don't Have a Lead Problem.
            <span className="block text-gradient">They Have an Execution Problem.</span>
          </h2>
        </motion.div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredProblem(problem.title)}
              onMouseLeave={() => setHoveredProblem(null)}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                zIndex: 20
              }}
            >
              <div className={`premium-glass-panel h-full p-6 cursor-pointer ${
                problem.warning ? 'border-red-500/30' : 'border-gray-500/30'
              } ${hoveredProblem === problem.title ? 'ring-2 ring-red-500/50' : ''}`}>
                {/* Warning Glow */}
                {problem.warning && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-red-500/30 pointer-events-none"
                    animate={{
                      boxShadow: hoveredProblem === problem.title 
                        ? '0 0 30px rgba(239, 68, 68, 0.5), inset 0 0 20px rgba(239, 68, 68, 0.1)'
                        : '0 0 10px rgba(239, 68, 68, 0.2), inset 0 0 5px rgba(239, 68, 68, 0.05)'
                    }}
                  />
                )}

                <div className="flex items-start space-x-4">
                  <div className={`text-3xl bg-gradient-to-br ${problem.color} bg-clip-text text-transparent`}>
                    {problem.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-2">{problem.title}</h3>
                    <p className="text-gray-300 text-sm mb-3 leading-relaxed">{problem.description}</p>
                    <div className="text-xs text-red-400 font-medium">
                      {problem.impact}
                    </div>
                  </div>
                </div>

                              </div>
            </motion.div>
          ))}
        </div>

        {/* Transition Statement */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-electric-blue/10 to-cyan-glow/10 rounded-full border border-electric-blue/30 backdrop-blur-md mb-8">
            <div className="w-4 h-4 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full pulse-glow-advanced" />
            <span className="text-lg font-medium text-white">
              LeadsThru AI replaces fragmented operations with autonomous execution.
            </span>
          </div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            viewport={{ once: true }}
          >
            {[
              {
                title: 'Unified Intelligence',
                description: 'All systems work together seamlessly',
                icon: '🧠'
              },
              {
                title: 'Instant Response',
                description: 'AI engages leads within minutes',
                icon: '⚡'
              },
              {
                title: 'Autonomous Growth',
                description: 'Self-optimizing campaigns and processes',
                icon: '🚀'
              }
            ].map((solution, index) => (
              <motion.div
                key={solution.title}
                className="premium-glass-panel p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="text-4xl mb-4 bg-gradient-to-br from-electric-blue to-cyan-glow bg-clip-text text-transparent">
                  {solution.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-3">{solution.title}</h4>
                <p className="text-gray-300 leading-relaxed">{solution.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-full blur-3xl"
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
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 rounded-full blur-3xl"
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

export default LeadProblems;
