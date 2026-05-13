import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Ring, Float } from '@react-three/drei';
import * as THREE from 'three';

// Giant AI Neural Sphere Component
function GiantNeuralSphere() {
  const meshRef = useRef();
  const ringRefs = useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Rotate main sphere
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.05;
      meshRef.current.rotation.x = Math.sin(time * 0.1) * 0.05;
    }
    
    // Rotate rings
    ringRefs.current.forEach((ring, index) => {
      if (ring) {
        const speed = 0.02 + index * 0.01;
        ring.rotation.x = time * speed;
        ring.rotation.y = time * speed * 0.5;
        ring.rotation.z = time * speed * 0.3;
      }
    });
  });

  return (
    <group>
      {/* Main Sphere */}
      <Sphere ref={meshRef} args={[3, 64, 64]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#2563EB"
          emissive="#2563EB"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.9}
        />
      </Sphere>
      
      {/* Rotating Rings */}
      {[...Array(8)].map((_, i) => (
        <Ring
          key={i}
          ref={(el) => ringRefs.current[i] = el}
          args={[4 + i * 0.5, 4.2 + i * 0.5, 64]}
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
      
      {/* Floating Neural Particles */}
      {[...Array(50)].map((_, i) => (
        <Float
          key={i}
          speed={1 + Math.random() * 2}
          rotationIntensity={0.5}
          floatIntensity={0.5}
        >
          <Sphere
            args={[0.05, 8, 8]}
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10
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

const FinalCTA = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 via-cyan-glow/10 to-purple-500/10" />
        <div className="absolute inset-0 holographic opacity-30" />
        <div className="absolute inset-0 neural-grid opacity-20" />
      </div>

      {/* 3D Neural Sphere */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#2563EB" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#06B6D4" />
          <pointLight position={[0, 15, 0]} intensity={0.8} color="#8B5CF6" />
          <GiantNeuralSphere />
        </Canvas>
      </div>

      {/* Moving Light Beams */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-full bg-gradient-to-b from-transparent via-electric-blue/10 to-transparent"
            style={{
              left: `${20 + i * 20}%`,
              transform: `rotate(${i * 45}deg)`,
            }}
            animate={{
              y: [-100, 100, -100],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.7,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-20">
        <motion.div
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
          }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-electric-blue/20 to-cyan-glow/20 rounded-full border border-electric-blue/30 backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="w-3 h-3 bg-electric-blue rounded-full pulse-glow" />
            <span className="text-sm font-medium text-electric-blue">
              Ready to Transform Your Marketing?
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-deep-graphite leading-tight"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Replace Manual Marketing with
            <span className="block text-gradient">Autonomous AI Infrastructure</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Scale campaigns, engage leads faster, automate conversations, optimize SEO, and execute customer acquisition through AI-powered intelligence.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <Link to="contact" smooth={true} duration={800}>
              <motion.button
                className="px-12 py-6 bg-gradient-to-r from-electric-blue to-cyan-glow text-white rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Start Generating Leads</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-glow to-electric-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 glow-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </Link>
            
            <Link to="demo" smooth={true} duration={800}>
              <motion.button
                className="px-12 py-6 bg-white/80 backdrop-blur-md border border-gray-200 text-deep-graphite rounded-full font-bold text-xl hover:bg-gray-50 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Schedule AI Demo
              </motion.button>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
          >
            {[
              { icon: '⚡', text: '5-Minute Setup', color: 'from-green-500 to-emerald-500' },
              { icon: '💳', text: 'No Credit Card Required', color: 'from-blue-500 to-cyan-500' },
              { icon: '🔒', text: 'Enterprise-Grade Security', color: 'from-purple-500 to-indigo-500' },
              { icon: '🤖', text: '24/7 AI Support', color: 'from-electric-blue to-cyan-glow' }
            ].map((item, index) => (
              <motion.div
                key={item.text}
                className="premium-glass-panel p-4 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className={`text-2xl mb-2 bg-gradient-to-br ${item.color} bg-clip-text text-transparent`}>
                  {item.icon}
                </div>
                <div className="text-sm font-bold text-deep-graphite">{item.text}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-full opacity-60"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                x: [0, 30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 5 + i,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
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

export default FinalCTA;
