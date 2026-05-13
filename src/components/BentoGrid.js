import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useScroll } from 'framer-motion';

const BentoGrid = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const features = [
    {
      id: 1,
      title: 'AI Campaign Launcher',
      description: 'Generate and launch campaigns across Meta, Google, LinkedIn, and Instagram using AI-generated audience intelligence.',
      icon: '🚀',
      color: 'from-blue-500 to-cyan-500',
      size: 'large',
      gradient: 'from-blue-600/20 to-cyan-600/20'
    },
    {
      id: 2,
      title: 'Voice AI Receptionist',
      description: 'Respond to leads instantly using conversational voice AI and automated workflows.',
      icon: '🎤',
      color: 'from-purple-500 to-pink-500',
      size: 'small',
      gradient: 'from-purple-600/20 to-pink-600/20'
    },
    {
      id: 3,
      title: 'Conversational SMS AI',
      description: 'Automate customer communication with intelligent messaging systems.',
      icon: '💬',
      color: 'from-green-500 to-emerald-500',
      size: 'small',
      gradient: 'from-green-600/20 to-emerald-600/20'
    },
    {
      id: 4,
      title: 'SEO Intelligence Engine',
      description: 'Deep-scan websites for technical SEO issues, keyword opportunities, and ranking bottlenecks.',
      icon: '🔍',
      color: 'from-yellow-500 to-orange-500',
      size: 'large',
      gradient: 'from-yellow-600/20 to-orange-600/20'
    },
    {
      id: 5,
      title: 'AI Competitor Intelligence',
      description: 'Track market trends, competitor strategies, campaign shifts, and audience movements in real time.',
      icon: '🎯',
      color: 'from-red-500 to-pink-500',
      size: 'small',
      gradient: 'from-red-600/20 to-pink-600/20'
    },
    {
      id: 6,
      title: 'Viral Creative Studio',
      description: 'Generate high-performing creatives, viral content hooks, ad copy, and video advertisements.',
      icon: '🎨',
      color: 'from-indigo-500 to-purple-500',
      size: 'large',
      gradient: 'from-indigo-600/20 to-purple-600/20'
    },
    {
      id: 7,
      title: 'Lookalike Audience AI',
      description: 'Build targeting systems using demographic, psychographic, and behavioral intelligence.',
      icon: '👥',
      color: 'from-cyan-500 to-blue-500',
      size: 'small',
      gradient: 'from-cyan-600/20 to-blue-600/20'
    },
    {
      id: 8,
      title: 'AI Lead Evaluator',
      description: 'Score, analyze, and prioritize leads automatically using AI intent analysis.',
      icon: '📊',
      color: 'from-emerald-500 to-green-500',
      size: 'small',
      gradient: 'from-emerald-600/20 to-green-600/20'
    },
    {
      id: 9,
      title: 'CRM Hygiene Bot',
      description: 'Clean pipelines, optimize CRM health, and automate sales workflows.',
      icon: '🤖',
      color: 'from-gray-500 to-slate-500',
      size: 'small',
      gradient: 'from-gray-600/20 to-slate-600/20'
    },
    {
      id: 10,
      title: 'Cross Platform Analytics',
      description: 'Connect all marketing channels into one AI-powered intelligence layer.',
      icon: '📈',
      color: 'from-orange-500 to-red-500',
      size: 'small',
      gradient: 'from-orange-600/20 to-red-600/20'
    },
    {
      id: 11,
      title: 'Keyword Intelligence',
      description: 'Discover high-performing search opportunities using AI-powered keyword analysis.',
      icon: '🔑',
      color: 'from-teal-500 to-cyan-500',
      size: 'small',
      gradient: 'from-teal-600/20 to-cyan-600/20'
    },
    {
      id: 12,
      title: 'Compliance Auditor',
      description: 'Identify campaign risks, operational gaps, and compliance issues instantly.',
      icon: '🛡️',
      color: 'from-rose-500 to-pink-500',
      size: 'large',
      gradient: 'from-rose-600/20 to-pink-600/20'
    }
  ];

  const getCardSize = (size) => {
    switch (size) {
      case 'large':
        return 'col-span-12 md:col-span-6 lg:col-span-8';
      case 'small':
        return 'col-span-12 md:col-span-6 lg:col-span-4';
      default:
        return 'col-span-12';
    }
  };

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-soft-silver to-white opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-deep-graphite mb-6">
            Premium AI
            <span className="block text-gradient">Feature Suite</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every feature designed to eliminate complexity and accelerate growth through autonomous AI infrastructure.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              className={`${getCardSize(feature.size)} relative`}
              initial={{ opacity: 0, scale: 0.8, rotateX: 45 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.05,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredCard(feature.id)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{
                y: -15,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              <div className={`premium-card h-full p-8 bg-gradient-to-br ${feature.gradient} border-transparent hover:border-electric-blue/30 transition-all duration-500 relative overflow-hidden group`}>
                {/* Animated Gradient Border */}
                <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-cyan-glow/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-electric-blue rounded-full opacity-50"
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        x: [0, 10, 0],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-3xl mb-6`}
                    animate={hoveredCard === feature.id ? {
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {feature.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-deep-graphite mb-4 group-hover:text-gradient transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Hover Indicator */}
                  <motion.div
                    className="flex items-center space-x-2 text-electric-blue font-medium"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ 
                      opacity: hoveredCard === feature.id ? 1 : 0,
                      x: hoveredCard === feature.id ? 0 : -10
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>Learn More</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </div>

                {/* Glow Effect */}
                {hoveredCard === feature.id && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 to-cyan-glow/10 blur-xl" />
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-electric-blue/5 to-cyan-glow/5 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-3xl"
            animate={{
              x: [0, -50, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
