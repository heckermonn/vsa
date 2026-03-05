/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = ['About', 'Team', 'Events', 'Gallery'];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuVariants = {
    hidden: { opacity: 0, y: -20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -20, scale: 0.95 },
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'
        }`}
    >
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className={`flex items-center justify-between backdrop-blur-md rounded-full px-6 py-3 transition-all duration-300 ${scrolled ? 'bg-white/80 shadow-glass border border-white/40' : 'bg-transparent'
          }`}>
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-playful-hover transition-all duration-300 border-2 border-brand-red overflow-hidden">
                <img src="/images/aevsa_logo.jpg" alt="AEVSA Logo" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <span className="font-brand font-black text-2xl tracking-tight text-brand-dark group-hover:text-brand-red transition-colors duration-300">
                VSA Ottawa
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {links.map(link => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="relative px-4 py-2 text-sm font-semibold text-gray-600 hover:text-brand-dark transition-colors rounded-full overflow-hidden group"
              >
                <span className="relative z-10">{link}</span>
                <span className="absolute inset-0 bg-brand-gold/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0 rounded-full"></span>
              </a>
            ))}
            <a
              href="#newsletter"
              className="ml-4 px-6 py-2 bg-brand-dark text-white text-sm font-bold rounded-full border-playful-sm hover:bg-brand-red hover:shadow-playful hover:-translate-y-1 transition-all duration-300"
            >
              Join Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-brand-dark focus:outline-none bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="md:hidden absolute top-full left-4 right-4 mt-2"
          >
            <div className="bg-white rounded-3xl shadow-glass border border-gray-100 p-4 flex flex-col gap-2">
              {links.map(link => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block py-3 px-4 rounded-2xl text-base font-bold text-gray-700 hover:bg-brand-light hover:text-brand-red transition-colors"
                >
                  {link}
                </a>
              ))}
              <hr className="my-2 border-gray-100" />
              <a
                href="#newsletter"
                onClick={() => setIsOpen(false)}
                className="block py-3 px-4 border-playful-sm text-center text-white font-bold bg-brand-red"
              >
                Join Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;