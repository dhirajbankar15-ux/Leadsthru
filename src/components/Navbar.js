import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScroll } from 'framer-motion';
import { Link } from 'react-scroll';

const Navbar = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [magneticPosition, setMagneticPosition] = useState({ x: 0, y: 0 });
  const buttonRef = useRef(null);

  const navLinks = [
    { name: 'Platform', href: 'platform' },
    { name: 'Intelligence', href: 'intelligence' },
    { name: 'Solutions', href: 'solutions' },
    { name: 'Pricing', href: 'pricing' },
    { name: 'Demo', href: 'demo' },
  ];

  // Magnetic button effect
  const handleMouseMove = (e) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) * 0.2;
    const deltaY = (e.clientY - centerY) * 0.2;
    
    setMagneticPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setMagneticPosition({ x: 0, y: 0 });
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'glass border-b border-white/20 shadow-lg'
            : 'bg-transparent'
        }`}
        initial={{ y: 0 }}
        animate={{ y: 0 }}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-electric-blue to-cyan-glow rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="text-xl font-bold text-deep-graphite">
                LeadsThru<span className="text-gradient">AI</span>
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-12">
              {navLinks.map((link, index) => (
                <Link
                  key={link.name}
                  to={link.href}
                  smooth={true}
                  duration={800}
                  className="text-gray-600 hover:text-electric-blue transition-all duration-300 font-medium text-sm relative group"
                >
                  {link.name}
                  <span className="absolute bottom-[-2px] left-0 w-0 h-0.5 bg-electric-blue transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              ref={buttonRef}
              className="hidden lg:block"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `translate(${magneticPosition.x}px, ${magneticPosition.y}px)`,
              }}
            >
              <motion.button
                className="relative px-8 py-3 bg-gradient-to-r from-electric-blue to-cyan-glow text-white rounded-full font-semibold text-sm overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Start Scaling</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-glow to-electric-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 glow-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              <div className="w-6 h-5 flex flex-col justify-center space-y-1">
                <motion.span
                  className="block h-0.5 bg-deep-graphite transition-all duration-300"
                  animate={{
                    rotate: mobileMenuOpen ? 45 : 0,
                    y: mobileMenuOpen ? 6 : 0,
                  }}
                />
                <motion.span
                  className="block h-0.5 bg-deep-graphite transition-all duration-300"
                  animate={{ opacity: mobileMenuOpen ? 0 : 1 }}
                />
                <motion.span
                  className="block h-0.5 bg-deep-graphite transition-all duration-300"
                  animate={{
                    rotate: mobileMenuOpen ? -45 : 0,
                    y: mobileMenuOpen ? -6 : 0,
                  }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[90] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-md"
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="absolute right-0 top-0 h-full w-64 bg-white/95 backdrop-blur-xl shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-xl font-bold text-deep-graphite">
                    LeadsThru<span className="text-gradient">AI</span>
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <nav className="space-y-4">
                  {navLinks.map((link, index) => (
                    <Link
                      key={link.name}
                      to={link.href}
                      smooth={true}
                      duration={800}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-2 text-gray-600 hover:text-electric-blue transition-colors font-medium"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
                
                <div className="mt-8">
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-electric-blue to-cyan-glow text-white rounded-full font-semibold">
                    Start Scaling
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
