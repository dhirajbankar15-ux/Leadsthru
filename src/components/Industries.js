import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useScroll } from 'framer-motion';

const Industries = () => {
  const [hoveredIndustry, setHoveredIndustry] = useState(null);

  const industries = [
    {
      name: 'SaaS',
      description: 'Scale subscription businesses with AI-powered lead qualification',
      icon: '☁️',
      color: 'from-blue-500 to-cyan-500',
      features: ['Free Trial Optimization', 'Churn Reduction', 'Product-Led Growth']
    },
    {
      name: 'Real Estate',
      description: 'Automate property lead nurturing and appointment scheduling',
      icon: '🏠',
      color: 'from-green-500 to-emerald-500',
      features: ['Property Matching AI', 'Virtual Tours', 'Market Analysis']
    },
    {
      name: 'Healthcare',
      description: 'Streamline patient acquisition and appointment booking',
      icon: '🏥',
      color: 'from-red-500 to-pink-500',
      features: ['Patient Intake AI', 'Appointment Scheduling', 'HIPAA Compliance']
    },
    {
      name: 'Automotive',
      description: 'Convert car shoppers with instant lead response',
      icon: '🚗',
      color: 'from-purple-500 to-indigo-500',
      features: ['Test Drive Scheduling', 'Vehicle Matching', 'Trade-in Analysis']
    },
    {
      name: 'Finance',
      description: 'Accelerate loan applications and financial consultations',
      icon: '💳',
      color: 'from-yellow-500 to-orange-500',
      features: ['Lead Scoring AI', 'Compliance Checking', 'Risk Assessment']
    },
    {
      name: 'Education',
      description: 'Boost enrollment with intelligent student engagement',
      icon: '🎓',
      color: 'from-indigo-500 to-purple-500',
      features: ['Course Recommendations', 'Student Onboarding', 'Retention AI']
    },
    {
      name: 'Agencies',
      description: 'Manage multiple client campaigns from one platform',
      icon: '🏢',
      color: 'from-rose-500 to-pink-500',
      features: ['Multi-Client Dashboard', 'White-Label Solutions', 'Performance Analytics']
    },
    {
      name: 'Enterprise',
      description: 'Enterprise-grade AI infrastructure for large organizations',
      icon: '🏛️',
      color: 'from-gray-500 to-slate-500',
      features: ['Advanced Analytics', 'Custom Integrations', 'Dedicated Support']
    },
    {
      name: 'eCommerce',
      description: 'Increase conversions with AI-powered shopping experiences',
      icon: '🛒',
      color: 'from-teal-500 to-cyan-500',
      features: ['Product Recommendations', 'Cart Recovery AI', 'Customer Segmentation']
    }
  ];

  const { scrollY } = useScroll();

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-soft-silver via-white to-soft-silver opacity-50" />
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
            Built for
            <span className="block text-gradient">High-Growth Businesses</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-specific AI solutions designed to accelerate growth and maximize ROI.
          </p>
        </motion.div>

        {/* Industry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              className="relative"
              initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.05,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndustry(industry.name)}
              onMouseLeave={() => setHoveredIndustry(null)}
              whileHover={{
                y: -15,
                scale: 1.05,
                transition: { duration: 0.3 }
              }}
            >
              <div className={`premium-card h-full p-8 bg-gradient-to-br ${industry.color}/5 border-transparent hover:border-electric-blue/30 transition-all duration-500 relative overflow-hidden group`}>
                {/* Animated Gradient Border */}
                <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-cyan-glow/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-electric-blue rounded-full opacity-50"
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [0, -15, 0],
                        x: [0, 8, 0],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                    />
                  ))}
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-br ${industry.color} rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto`}
                    animate={hoveredIndustry === industry.name ? {
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {industry.icon}
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-deep-graphite mb-4 text-center group-hover:text-gradient transition-colors duration-300">
                    {industry.name}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6 text-center">
                    {industry.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {industry.features.map((feature, i) => (
                      <motion.div
                        key={feature}
                        className="flex items-center space-x-2 text-sm text-gray-600"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ 
                          opacity: hoveredIndustry === industry.name ? 1 : 0,
                          x: hoveredIndustry === industry.name ? 0 : -10
                        }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="w-1.5 h-1.5 bg-gradient-to-r from-electric-blue to-cyan-glow rounded-full" />
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Hover CTA */}
                  <motion.div
                    className="mt-6 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ 
                      opacity: hoveredIndustry === industry.name ? 1 : 0,
                      y: hoveredIndustry === industry.name ? 0 : 10
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <button className={`px-6 py-2 bg-gradient-to-r ${industry.color} text-white rounded-full font-medium text-sm hover:shadow-lg transition-all duration-300`}>
                      Learn More
                    </button>
                  </motion.div>
                </div>

                {/* Glow Effect */}
                {hoveredIndustry === industry.name && (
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

        {/* Stats Section */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {[
            { number: '500+', label: 'Enterprise Clients' },
            { number: '2M+', label: 'Leads Generated' },
            { number: '95%', label: 'Client Satisfaction' },
            { number: '24/7', label: 'AI Support' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center premium-card p-6"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-3xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-electric-blue/10 to-cyan-glow/10 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, -50, 0],
              y: [0, 50, 0],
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

export default Industries;
