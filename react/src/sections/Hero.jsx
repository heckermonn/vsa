import { motion } from 'framer-motion';
import { BlobPattern } from '../assets/patterns';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", bounce: 0.5 }
    },
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Dynamic Backgrounds */}
      <BlobPattern className="top-10 -left-20 w-[600px] text-brand-gold/30 -rotate-12" />
      <BlobPattern className="bottom-10 -right-20 w-[800px] text-brand-red/20 rotate-45" />

      <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Typography & Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div variants={itemVariants} className="inline-block mb-4">
              <span className="bg-brand-gold/20 text-brand-gold font-bold px-4 py-2 rounded-full border border-brand-gold/30">
                ⭐ uOttawa & Carleton Univ.
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-7xl font-black text-brand-dark leading-[1.1] mb-6"
            >
              Vietnamese <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-500">
                Student Assoc.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium"
            >
              Connecting cultures, creating community, and celebrating heritage. Join the most vibrant student family in the capital! 🎉
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#events"
                className="w-full sm:w-auto px-8 py-4 bg-brand-red text-white font-bold rounded-2xl shadow-playful hover:shadow-playful-hover hover:-translate-y-1 transition-all border-playful text-center"
              >
                See Upcoming Events
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#about"
                className="w-full sm:w-auto px-8 py-4 bg-white text-brand-dark font-bold rounded-2xl shadow-playful hover:shadow-playful-hover hover:-translate-y-1 transition-all border-playful text-center"
              >
                Learn More
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Hero Visuals / Image Stack */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.4, delay: 0.4, duration: 1 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-brand-green rounded-[3rem] rotate-6 border-playful opacity-20"></div>
              <div className="absolute inset-0 bg-brand-gold rounded-[3rem] -rotate-3 border-playful"></div>
              <img
                src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop"
                alt="VSA Students"
                className="absolute inset-0 w-full h-full object-cover rounded-[3rem] border-playful shadow-playful"
              />

              {/* Floating element */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 bg-white p-4 rounded-2xl border-playful shadow-playful flex items-center gap-4"
              >
                <div className="text-4xl">🍜</div>
                <div>
                  <div className="font-black text-brand-dark">Pho Night</div>
                  <div className="text-brand-red font-bold text-sm">Coming Soon!</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;