import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Ring, Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import './styles/hero.css';

// Import all components
import PlatformSystems from './components/PlatformSystems';
import LeadProblems from './components/LeadProblems';
import LeadResponseEngine from './components/LeadResponseEngine';
import CompetitorIntelligence from './components/CompetitorIntelligence';
import CreativeStudio from './components/CreativeStudio';
import SEOIntelligence from './components/SEOIntelligence';
import WhyDifferent from './components/WhyDifferent';
import Industries from './components/Industries';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

// Advanced AI Core Component
function AICore() {
  const meshRef = React.useRef();
  const ringRefs = React.useRef([]);
  const particlesRef = React.useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate main sphere with complex motion
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.05;
      meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
      meshRef.current.rotation.z = Math.cos(time * 0.08) * 0.05;
    }
    
    // Rotate rings with different speeds
    ringRefs.current.forEach((ring, index) => {
      if (ring) {
        const speed = 0.02 + index * 0.01;
        ring.rotation.x = time * speed;
        ring.rotation.y = time * speed * 0.5;
        ring.rotation.z = time * speed * 0.3;
      }
    });

    // Animate particles
    particlesRef.current.forEach((particle, index) => {
      if (particle) {
        const offset = index * 0.5;
        particle.position.x = Math.sin(time + offset) * 0.1;
        particle.position.y = Math.cos(time + offset) * 0.1;
        particle.position.z = Math.sin(time * 0.5 + offset) * 0.1;
      }
    });
  });

  return (
    <group>
      {/* Main Neural Sphere */}
      <Sphere ref={meshRef} args={[2.5, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#2563EB"
          emissive="#2563EB"
          emissiveIntensity={0.3}
          roughness={0.1}
          metalness={0.9}
        />
      </Sphere>
      
      {/* Neural Rings */}
      {[...Array(6)].map((_, i) => (
        <Ring
          key={i}
          ref={(el) => ringRefs.current[i] = el}
          args={[3.5 + i * 0.6, 3.7 + i * 0.6, 64]}
          position={[0, 0, 0]}
          rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
        >
          <meshStandardMaterial
            color={i % 2 === 0 ? "#2563EB" : "#06B6D4"}
            emissive={i % 2 === 0 ? "#2563EB" : "#06B6D4"}
            emissiveIntensity={0.2}
            roughness={0.1}
            metalness={0.95}
            side={THREE.DoubleSide}
          />
        </Ring>
      ))}
      
      {/* Neural Particles */}
      {[...Array(30)].map((_, i) => (
        <Float
          key={i}
          speed={1 + Math.random() * 2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <Sphere
            ref={(el) => particlesRef.current[i] = el}
            args={[0.05, 8, 8]}
            position={[
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 8,
              (Math.random() - 0.5) * 8
            ]}
          >
            <meshStandardMaterial
              color="#06B6D4"
              emissive="#06B6D4"
              emissiveIntensity={1}
              roughness={0}
              metalness={1}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

// Floating Glass Panel Component
function FloatingGlassPanel({ title, icon, index }) {
  return (
    <motion.div
      className="absolute premium-glass-panel p-2 cursor-pointer border border-electric-blue/40 shadow-lg"
      style={{
        top: `${[20, 20, 20, 70, 70, 70][index]}%`,
        left: `${[5, 35, 65, 5, 35, 65][index]}%`,
        transform: 'translate(-50%, -50%)'
      }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ 
        opacity: [0.8, 1, 0.8],
        scale: [0.9, 1, 0.9]
      }}
      transition={{ 
        delay: index * 0.2,
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse"
      }}
      whileHover={{ 
        scale: 1.1,
        backgroundColor: "rgba(37, 99, 235, 0.2)",
        borderColor: "rgba(37, 99, 235, 0.6)"
      }}
    >
      <div className="flex items-center space-x-2">
        <motion.div 
          className="w-6 h-6 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-lg flex items-center justify-center text-xs font-bold"
          animate={{
            background: [
              "linear-gradient(to bottom right, #2563eb, #06b6d4)",
              "linear-gradient(to bottom right, #06b6d4, #8b5cf6)",
              "linear-gradient(to bottom right, #8b5cf6, #2563eb)"
            ]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {icon}
        </motion.div>
        <div>
          <motion.div 
            className="text-xs font-bold text-deep-graphite"
            animate={{
              color: ["#1f2937", "#2563eb", "#1f2937"]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {title}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef();

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, -50]);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Handle scroll for navbar
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Handle mouse movement for 3D effects
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      lenis.destroy();
    };
  }, []);

  const aiPanels = [
    { title: 'Voice AI', icon: '🎤' },
    { title: 'Competitor Intel', icon: '🎯' },
    { title: 'SEO Engine', icon: '🔍' },
    { title: 'Lead Scoring', icon: '📊' },
    { title: 'AI Campaigns', icon: '🚀' },
    { title: 'Audience AI', icon: '👥' }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-deep-graphite overflow-x-hidden">
      {/* Advanced Background Systems */}
      <div className="fixed inset-0">
        {/* Neural Grid */}
        <div className="absolute inset-0 neural-grid opacity-20 pointer-events-none" />
        
        {/* Holographic Overlay */}
        <div className="absolute inset-0 holographic opacity-30 pointer-events-none" />
        
        {/* Floating Particles */}
        <div className="particles pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${10 + Math.random() * 20}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Floating Glass Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'premium-glass-navbar border-b border-white/20 shadow-2xl' : 'premium-glass-navbar border-b border-white/10'
        }`}
        animate={{
          y: scrolled ? -10 : 0,
          backdropFilter: scrolled ? 'blur(30px)' : 'blur(20px)',
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.08)',
        }}
        transition={{
          duration: 0.5,
          ease: [0.16, 1, 0.3, 1]
        }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className={`flex justify-between items-center transition-all duration-500 ${
          scrolled ? 'h-16' : 'h-24'
        }`}>
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`bg-gradient-to-br from-electric-blue to-cyan-glow rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-500 ${
                  scrolled ? 'w-10 h-10' : 'w-12 h-12'
                }`}>
                <span className={`text-white font-bold transition-all duration-500 ${
                  scrolled ? 'text-lg' : 'text-xl'
                }`}>L</span>
              </div>
              <span className={`font-bold tracking-tight transition-all duration-500 ${
                scrolled ? 'text-xl' : 'text-2xl'
              }`}>
                LeadsThru<span className="text-gradient">AI</span>
              </span>
            </motion.div>

            {/* Navigation Links */}
            <div className="hidden lg:flex items-center space-x-12">
              {['Platform', 'Intelligence', 'Automation', 'Solutions', 'Pricing', 'Demo'].map((link, index) => (
                <motion.a
                  key={link}
                  href="#"
                  className="text-gray-600 hover:text-electric-blue transition-all duration-500 font-medium text-sm tracking-wide relative group"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  {link}
                  <span className="absolute bottom-[-2px] left-0 w-0 h-0.5 bg-gradient-to-r from-electric-blue to-cyan-glow transition-all duration-500 group-hover:w-full" />
                </motion.a>
              ))}
            </div>

            {/* CTA Button */}
            <motion.button
              className="premium-cta-button"
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              Start Scaling
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Cinematic Hero Section */}
      <section className="relative overflow-visible min-h-screen flex items-center justify-center pt-24">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-white">
          <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/2 via-cyan-glow/1 to-purple-500/1" />
          <div className="absolute inset-0 holographic opacity-10" />
          
          {/* Enhanced Dynamic Light Beams */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-full bg-gradient-to-b from-transparent via-electric-blue/15 to-transparent"
                style={{
                  left: `${10 + i * 15}%`,
                  transform: `rotate(${i * 60}deg)`,
                }}
                animate={{
                  y: [-100, 100, -100],
                  opacity: [0, 0.25, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 8 + i * 1.5,
                  repeat: Infinity,
                  delay: i * 0.8,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-screen">
            {/* Left Content */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5 }}
            >
              
              {/* Massive Headline */}
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none whitespace-nowrap"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                AI Infrastructure for
                <span className="block text-gradient">Modern</span>
                <span className="block text-gradient">Lead Generation</span>
              </motion.h1>

              {/* Subtext */}
              <motion.p
                className="text-xl text-gray-600 max-w-2xl leading-relaxed font-medium"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                Launch campaigns, engage leads instantly, generate AI creatives, optimize SEO, monitor competitors, and automate customer acquisition through one intelligent AI ecosystem.
              </motion.p>

              {/* Tagline */}
              <motion.div
                className="text-3xl font-black text-gradient"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                "Leads Engineered by AI"
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
              >
                <motion.button
                  className="premium-primary-button"
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Scaling
                </motion.button>
                
                <motion.button
                  className="premium-secondary-button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Experience Demo
                </motion.button>
              </motion.div>

              {/* Trust Metrics */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
              >
                {[
                  { label: '5 Minute Response', value: '5min' },
                  { label: 'AI Automation', value: '100%' },
                  { label: 'Platform Intel', value: '360°' },
                  { label: 'SEO Insights', value: '24/7' }
                ].map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    className="premium-metric-card"
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-2xl font-black text-gradient mb-1">{metric.value}</div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">{metric.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Side - 3D AI Core */}
            <motion.div
              className="relative h-[600px]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              style={{
                transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`
              }}
            >
              {/* Enhanced 3D Scene */}
              <div className="absolute inset-0">
                <Canvas
                  camera={{ position: [0, 0, 8], fov: 45 }}
                  style={{
                    overflow: "visible",
                    width: "100%",
                    height: "100%"
                  }}
                >
                  <PerspectiveCamera makeDefault position={[0, 0, 8]} />
                  <ambientLight intensity={0.4} />
                  <pointLight position={[15, 15, 15]} intensity={1.5} color="#2563EB" />
                  <pointLight position={[-15, -15, -15]} intensity={1} color="#06B6D4" />
                  <pointLight position={[0, 20, 0]} intensity={1.2} color="#8B5CF6" />
                  <spotLight position={[0, 10, 10]} angle={0.3} penumbra={1} intensity={0.8} color="#2563EB" />
                  <AICore />
                  <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
                </Canvas>
              </div>

                          </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-electric-blue/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-electric-blue rounded-full mt-2" />
          </div>
        </motion.div>
      </section>

      {/* Section 2 - Platform Systems */}
      <PlatformSystems />

      {/* Section 3 - Lead Problems */}
      <LeadProblems />

      {/* Section 4 - AI Lead Response Engine */}
      <LeadResponseEngine />

      {/* Section 5 - AI Competitor Intelligence */}
      <CompetitorIntelligence />

      {/* Section 6 - AI Creative Studio */}
      <CreativeStudio />

      {/* Section 7 - SEO Intelligence Engine */}
      <SEOIntelligence />

      {/* Section 8 - Why We Are Different */}
      <WhyDifferent />

      {/* Section 9 - Industries */}
      <Industries />

      {/* Section 10 - Enterprise Positioning */}
      <section className="py-32 relative overflow-hidden bg-gradient-to-br from-deep-graphite to-black">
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
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              The Future of
              <span className="block text-gradient">Customer Acquisition Infrastructure</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              LeadsThru AI is building interconnected AI systems that automate growth execution, customer engagement, and acquisition intelligence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Scalable Infrastructure',
                description: 'Enterprise-grade AI systems built for massive scale',
                icon: '🏗️'
              },
              {
                title: 'AI-Driven Optimization',
                description: 'Machine learning continuously improves performance',
                icon: '🤖'
              },
              {
                title: 'Autonomous Operations',
                description: 'Self-managing campaigns and engagement systems',
                icon: '⚡'
              },
              {
                title: 'Enterprise Security',
                description: 'Bank-level security for all customer data',
                icon: '🔒'
              },
              {
                title: 'Connected Intelligence',
                description: 'All systems share data for optimal performance',
                icon: '🧠'
              },
              {
                title: 'Future-Ready Architecture',
                description: 'Built for the next decade of AI innovation',
                icon: '🚀'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="premium-glass-panel p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                <div className="text-4xl mb-4 bg-gradient-to-br from-electric-blue to-cyan-glow bg-clip-text text-transparent">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
