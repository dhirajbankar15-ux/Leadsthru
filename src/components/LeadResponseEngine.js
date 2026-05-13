import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LeadResponseEngine = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [responseTime, setResponseTime] = useState(0);
  const [conversionProbability, setConversionProbability] = useState(0);
  const [activeLead, setActiveLead] = useState(null);

  const workflowSteps = [
    { 
      title: 'Lead Captured', 
      icon: '👤', 
      description: 'Lead enters system from any channel',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      title: 'AI Evaluates Intent', 
      icon: '🤖', 
      description: 'AI analyzes behavioral signals and intent',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      title: 'Behavioral Analysis', 
      icon: '🧠', 
      description: 'Deep psychographic and demographic analysis',
      color: 'from-purple-500 to-indigo-500'
    },
    { 
      title: 'Voice AI Calls', 
      icon: '📞', 
      description: 'AI-powered voice conversations begin',
      color: 'from-orange-500 to-red-500'
    },
    { 
      title: 'SMS Follow-Up', 
      icon: '💬', 
      description: 'Automated SMS sequences engage',
      color: 'from-pink-500 to-rose-500'
    },
    { 
      title: 'CRM Updated', 
      icon: '📊', 
      description: 'All data synchronized across systems',
      color: 'from-teal-500 to-cyan-500'
    },
    { 
      title: 'Sales Team Routed', 
      icon: '🔔', 
      description: 'Qualified leads routed to appropriate team',
      color: 'from-yellow-500 to-amber-500'
    },
    { 
      title: 'Conversion Optimized', 
      icon: '🎯', 
      description: 'AI continues optimization throughout journey',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const sampleLeads = [
    { name: 'Tech Startup', value: '$45K', probability: 92, source: 'Website' },
    { name: 'Enterprise Client', value: '$120K', probability: 87, source: 'LinkedIn' },
    { name: 'ECommerce Store', value: '$28K', probability: 78, source: 'Google Ads' },
    { name: 'SaaS Company', value: '$67K', probability: 95, source: 'Referral' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % workflowSteps.length);
      setResponseTime(prev => Math.min(300, prev + Math.random() * 60));
      setConversionProbability(prev => Math.min(95, prev + Math.random() * 15));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const leadInterval = setInterval(() => {
      setActiveLead(sampleLeads[Math.floor(Math.random() * sampleLeads.length)]);
    }, 3000);

    return () => clearInterval(leadInterval);
  }, []);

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
            Every Lead Gets
            <span className="block text-gradient">Immediate Attention</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Speed directly impacts conversion probability. Our AI infrastructure engages leads within minutes using intelligent automation systems.
          </p>
        </motion.div>

        {/* Giant Animated Flow Visualization */}
        <div className="relative h-[600px] mb-20">
          {/* Flow Path */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <defs>
              <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="50%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            
            {/* Main Flow Line */}
            <motion.path
              d="M 200 300 Q 600 200 1000 300"
              stroke="url(#flowGradient)"
              strokeWidth="3"
              fill="none"
              strokeDasharray="10,5"
              animate={{
                strokeDashoffset: [0, -15],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />
          </svg>

          {/* Workflow Steps - Alternating Above/Below Line */}
          {workflowSteps.map((step, index) => {
            const containerWidth = 1200;
            const spacing = containerWidth / (workflowSteps.length + 1);
            const x = spacing * (index + 1);
            const baseY = 300;
            const amplitude = 60;
            const y = baseY + (index % 2 === 0 ? -amplitude : amplitude) + Math.sin(index * 0.8) * 10;
            
            return (
              <motion.div
                key={step.title}
                className="absolute"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: activeStep === index ? 1 : 0.7,
                  scale: activeStep === index ? 1.2 : 1,
                  rotate: activeStep === index ? [0, 5, -5, 0] : 0,
                  y: activeStep === index ? [0, -10, 0] : 0
                }}
                transition={{ 
                  duration: 0.5,
                  rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                  y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <div className={`premium-glass-panel p-4 text-center w-36 h-36 ${activeStep === index ? 'ring-2 ring-electric-blue/50' : ''}`}>
                  <div className={`text-2xl mb-1 bg-gradient-to-br ${step.color} bg-clip-text text-transparent`}>
                    {step.icon}
                  </div>
                  <div className="text-xs font-bold text-deep-graphite mb-1">{step.title}</div>
                  <div className="text-xs text-gray-600 line-clamp-1">{step.description}</div>
                </div>
              </motion.div>
            );
          })}

          {/* Animated Signal */}
          {workflowSteps.map((step, index) => {
            const containerWidth = 1200;
            const spacing = containerWidth / (workflowSteps.length + 1);
            const x = spacing * (index + 1);
            const baseY = 300;
            const amplitude = 60;
            const y = baseY + (index % 2 === 0 ? -amplitude : amplitude) + Math.sin(index * 0.8) * 10;
            
            return (
              <motion.div
                key={`signal-${index}`}
                className="absolute w-4 h-4 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 2,
                  delay: index * 2,
                  repeat: Infinity,
                  repeatDelay: (workflowSteps.length - 1) * 2,
                  ease: "easeInOut"
                }}
                onAnimationComplete={() => {
                  setActiveStep(index);
                }}
              >
                <div className="w-8 h-8 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full animate-ping absolute" />
              </motion.div>
            );
          })}
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            {
              title: 'Reduce Lead Decay',
              description: 'Engage leads before they go cold',
              value: '80%',
              icon: '📉'
            },
            {
              title: 'Increase Conversion Speed',
              description: 'Accelerate the sales cycle',
              value: '5x',
              icon: '⚡'
            },
            {
              title: 'Improve Engagement',
              description: 'Consistent multi-channel follow-up',
              value: '100%',
              icon: '📞'
            },
            {
              title: 'Eliminate Missed Opportunities',
              description: 'Never lose a qualified lead',
              value: '0%',
              icon: '🎯'
            }
          ].map((benefit, index) => (
            <motion.div
              key={benefit.title}
              className="premium-glass-panel p-6 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="text-3xl mb-3">{benefit.icon}</div>
              <div className="text-2xl font-bold text-gradient mb-2">{benefit.value}</div>
              <div className="text-sm font-bold text-deep-graphite mb-2">{benefit.title}</div>
              <div className="text-xs text-gray-600">{benefit.description}</div>
            </motion.div>
          ))}
        </div>

        {/* Live Activity Feed */}
        <motion.div
          className="premium-glass-panel p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-deep-graphite mb-6">Live Lead Activity</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Response Timer */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Average Response Time</span>
                <span className="text-lg font-bold text-gradient">{Math.round(responseTime)}s</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-electric-blue to-cyan-glow"
                  animate={{ width: `${Math.min(100, (300 - responseTime) / 3)}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Conversion Probability */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-600">Conversion Probability</span>
                <span className="text-lg font-bold text-gradient">{Math.round(conversionProbability)}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                  animate={{ width: `${conversionProbability}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </div>

          {/* Active Leads */}
          <div className="mt-8">
            <h4 className="text-lg font-bold text-deep-graphite mb-4">Currently Engaging</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {sampleLeads.map((lead, index) => (
                <motion.div
                  key={lead.name}
                  className={`premium-glass-panel p-4 cursor-pointer ${activeLead?.name === lead.name ? 'ring-2 ring-electric-blue/50' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setActiveLead(lead)}
                >
                  <div className="text-sm font-bold text-deep-graphite mb-1">{lead.name}</div>
                  <div className="text-xs text-gray-600 mb-2">{lead.source}</div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold text-gradient">{lead.value}</span>
                    <span className="text-xs text-green-500">{lead.probability}%</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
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
      </div>
    </section>
  );
};

export default LeadResponseEngine;
