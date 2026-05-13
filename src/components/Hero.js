import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Ring, Float } from '@react-three/drei';
import * as THREE from 'three';
import { Link } from 'react-scroll';

// 3D AI Sphere Component
function AISphere() {
  const meshRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();
  const ringRef3 = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate main sphere
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.1;
      meshRef.current.rotation.x = Math.sin(time * 0.3) * 0.1;
    }
    
    // Rotate rings
    if (ringRef1.current) {
      ringRef1.current.rotation.x = time * 0.2;
      ringRef1.current.rotation.z = time * 0.1;
    }
    
    if (ringRef2.current) {
      ringRef2.current.rotation.y = time * 0.15;
      ringRef2.current.rotation.z = -time * 0.1;
    }
    
    if (ringRef3.current) {
      ringRef3.current.rotation.x = -time * 0.1;
      ringRef3.current.rotation.y = time * 0.2;
    }
  });

  return (
    <group>
      {/* Main Sphere */}
      <Sphere ref={meshRef} args={[2, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#2563EB"
          emissive="#2563EB"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.8}
        />
      </Sphere>
      
      {/* Rotating Rings */}
      <Ring ref={ringRef1} args={[3, 3.2, 64]} position={[0, 0, 0]} rotation={[0, 0, 0]}>
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.9}
          side={THREE.DoubleSide}
        />
      </Ring>
      
      <Ring ref={ringRef2} args={[3.5, 3.7, 64]} position={[0, 0, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <meshStandardMaterial
          color="#2563EB"
          emissive="#2563EB"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.8}
          side={THREE.DoubleSide}
        />
      </Ring>
      
      <Ring ref={ringRef3} args={[4, 4.2, 64]} position={[0, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
        <meshStandardMaterial
          color="#06B6D4"
          emissive="#06B6D4"
          emissiveIntensity={0.1}
          roughness={0.4}
          metalness={0.7}
          side={THREE.DoubleSide}
        />
      </Ring>
      
      {/* Glowing Particles */}
      {[...Array(20)].map((_, i) => (
        <Float
          key={i}
          speed={2 + Math.random() * 2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <Sphere args={[0.05, 16, 16]} position={[
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 6
          ]}>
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

// Floating Card Component
function FloatingCard({ title, index }) {
  return (
    <motion.div
      className="absolute premium-card p-4 bg-white/90 backdrop-blur-md border border-white/30 shadow-xl"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.2, duration: 0.6 }}
      style={{
        top: `${20 + (index % 3) * 25}%`,
        right: `${10 + Math.floor(index / 3) * 30}%`,
        transform: `translateY(${Math.sin(Date.now() * 0.001 + index) * 10}px)`,
      }}
    >
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-lg flex items-center justify-center">
          <span className="text-white text-xs font-bold">AI</span>
        </div>
        <span className="text-sm font-semibold text-deep-graphite">{title}</span>
      </div>
    </motion.div>
  );
}

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -100]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const trustMetrics = [
    { label: '5 Minute Lead Response', value: '5min' },
    { label: 'AI Campaign Automation', value: '100%' },
    { label: 'Cross Platform Intelligence', value: '360°' },
    { label: 'Real-Time SEO Insights', value: '24/7' },
  ];

  const floatingCards = [
    'Voice AI',
    'SEO Intelligence',
    'Competitor Tracking',
    'Campaign AI',
    'CRM Automation',
    'Lead Scoring',
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-soft-silver to-white opacity-80" />
        <div className="absolute inset-0 holographic opacity-20" />
      </div>

      {/* 3D Scene */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#2563EB" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06B6D4" />
          <AISphere />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Floating Cards */}
      {floatingCards.map((card, index) => (
        <FloatingCard key={card} title={card} index={index} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Side */}
          <motion.div
            style={{ y: y1, opacity }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-electric-blue/10 to-cyan-glow/10 rounded-full border border-electric-blue/20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="w-2 h-2 bg-electric-blue rounded-full pulse-glow" />
              <span className="text-sm font-medium text-electric-blue">
                AI Infrastructure for Lead Generation
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-deep-graphite leading-tight whitespace-nowrap"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              AI Infrastructure for
              <span className="block text-gradient">Modern</span>
              <span className="block text-gradient">Lead Generation</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Launch campaigns, engage leads instantly, generate AI creatives, optimize SEO, monitor competitors, and automate customer conversations through one intelligent growth platform.
            </motion.p>

            {/* Tagline */}
            <motion.div
              className="text-2xl font-bold text-gradient"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              "Leads Engineered by AI"
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <Link to="platform" smooth={true} duration={800}>
                <motion.button
                  className="px-8 py-4 bg-gradient-to-r from-electric-blue to-cyan-glow text-white rounded-full font-semibold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 relative overflow-hidden group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">Start Scaling</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-glow to-electric-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
              </Link>
              
              <Link to="demo" smooth={true} duration={800}>
                <motion.button
                  className="px-8 py-4 bg-white/80 backdrop-blur-md border border-gray-200 text-deep-graphite rounded-full font-semibold text-lg hover:bg-gray-50 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book Live Demo
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Trust Metrics */}
          <motion.div
            style={{ y: y2 }}
            className="grid grid-cols-2 gap-6"
          >
            {trustMetrics.map((metric, index) => (
              <motion.div
                key={metric.label}
                className="premium-card p-6 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-3xl font-bold text-gradient mb-2">
                  {metric.value}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {metric.label}
                </div>
              </motion.div>
            ))}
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
  );
};

export default Hero;
