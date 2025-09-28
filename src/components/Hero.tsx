import { motion } from 'framer-motion';
import { ArrowRight, Code, Smartphone, BarChart3 } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="home" className="min-h-screen relative overflow-hidden gradient-bg flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1.2, 1, 1.2]
          }}
          transition={{ 
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-orange-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.div
            variants={itemVariants}
            className="mb-8"
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              <span className="text-white">Transform Your</span>{' '}
              <span className="text-gradient">Digital Vision</span>
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto"
            >
              We craft stunning websites, powerful mobile apps, and intelligent dashboards 
              that drive your business forward
            </motion.p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary flex items-center gap-2 text-lg"
            >
              Get Started
              <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass-effect px-8 py-3 rounded-lg text-white font-semibold hover:bg-white/20 transition-all duration-300"
            >
              View Our Work
            </motion.button>
          </motion.div>

          {/* Service Icons */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center gap-8 md:gap-16"
          >
            {[
              { icon: Code, label: 'Web Development', color: 'text-blue-400' },
              { icon: Smartphone, label: 'Mobile Apps', color: 'text-cyan-400' },
              { icon: BarChart3, label: 'Dashboards', color: 'text-orange-400' }
            ].map((service, index) => (
              <motion.div
  key={service.label}
  whileHover={{ scale: 1.1 }}
  className="group cursor-pointer w-32 text-center" // fixed width for all cards
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.8 + index * 0.1 }}
>
  <div className="glass-effect p-4 rounded-xl mb-3 flex items-center justify-center mx-auto group-hover:glow-effect transition-all duration-300">
    <service.icon size={32} className={service.color} />
  </div>
  <p className="text-sm text-gray-400 group-hover:text-white transition-colors">
    {service.label}
  </p>
</motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;