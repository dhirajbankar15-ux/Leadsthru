import React from 'react';
import { motion } from 'framer-motion';
import { useScroll, useTransform } from 'framer-motion';

const ProblemSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, -30]);

  const problems = [
    {
      title: 'Slow Lead Response',
      description: 'Leads go cold while teams manually process and qualify them',
      icon: '⏰',
      color: 'from-red-500 to-orange-500'
    },
    {
      title: 'Disconnected Tools',
      description: 'Multiple platforms create data silos and workflow gaps',
      icon: '🔗',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Weak Targeting',
      description: 'Generic audience targeting wastes budget and reduces ROI',
      icon: '🎯',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Manual Campaign Setup',
      description: 'Time-consuming manual processes delay campaign launches',
      icon: '⚙️',
      color: 'from-gray-500 to-slate-500'
    },
    {
      title: 'Inconsistent Follow-ups',
      description: 'Human error leads to missed opportunities and lost revenue',
      icon: '📞',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'SEO Blind Spots',
      description: 'Technical issues and keyword gaps limit organic growth',
      icon: '🔍',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      title: 'Poor Attribution',
      description: 'Unable to track which channels drive actual conversions',
      icon: '📊',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      title: 'Missed Revenue',
      description: 'Inefficient processes directly impact bottom line results',
      icon: '💰',
      color: 'from-emerald-500 to-green-500'
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-soft-silver via-white to-soft-silver opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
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
            Marketing Teams Are
            <span className="block text-red-500">Drowning in Complexity</span>
          </motion.h2>
        </motion.div>

        {/* Floating Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              className="relative"
              initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -20,
                rotateX: 5,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <div className={`premium-card p-6 h-full bg-gradient-to-br ${problem.color}/5 border-${problem.color.split('-')[1]}-20 hover:border-${problem.color.split('-')[1]}-40`}>
                <div className="text-4xl mb-4">{problem.icon}</div>
                <h3 className="text-lg font-bold text-deep-graphite mb-3">{problem.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{problem.description}</p>
                
                {/* Floating effect */}
                <motion.div
                  className="absolute inset-0 rounded-24 opacity-0 hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${problem.color.split(' ')[0].replace('from-', '')}20, ${problem.color.split(' ')[2].replace('to-', '')}20)`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Transition Statement */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-block">
            <div className="premium-card p-8 bg-gradient-to-r from-electric-blue/10 to-cyan-glow/10 border border-electric-blue/30">
              <h3 className="text-2xl font-bold text-deep-graphite mb-4">
                LeadsThru AI replaces fragmented marketing systems with
                <span className="block text-gradient">autonomous growth infrastructure.</span>
              </h3>
              <div className="flex justify-center space-x-8 mt-6">
                {['Unified Platform', 'AI Automation', 'Real-Time Intelligence'].map((feature, index) => (
                  <motion.div
                    key={feature}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm font-medium text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Background Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-electric-blue/10 to-cyan-glow/10"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, 20, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 5 + i,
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

export default ProblemSection;
