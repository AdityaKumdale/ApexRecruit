import { motion, type Variants } from 'framer-motion';

const RadarSection = () => {
  // Variants for the container to orchestrate the popping avatars
  // "staggerChildren" handles the delay between each child automatically
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3, // Delay between each avatar pop
        delayChildren: 0.2,   // Initial delay before starting
      },
    },
  };

  // Variants for the individual avatars (pop up effect)
  const avatarVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20
      }
    },
  }

  return (
    <motion.div
      className="shrink-0 relative w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] flex items-center justify-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }} // Trigger when 30% visible, run once
      variants={containerVariants}
    >
      {/* Background decoration: Static dashed circles */}
      <div className="absolute w-full h-full border border-dashed border-gray-300 rounded-full" />
      <div className="absolute w-[70%] h-[70%] border border-dashed border-gray-300 rounded-full" />
      <div className="absolute w-[40%] h-[40%] border border-dashed border-gray-300 rounded-full" />

      {/* Rotating radar scanner effect */}
      <motion.div
        className="absolute inset-0 rounded-full z-0"
        style={{ willChange: "transform" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        {/* The Gradient Sweep */}
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(transparent_270deg,rgba(251,146,60,0.2)_360deg)]" />
        {/* The Leading Line */}
        <div className="absolute top-0 left-1/2 w-[2px] h-1/2 bg-gradient-to-t from-orange-400/50 to-orange-400 origin-bottom -translate-x-1/2" />
      </motion.div>

      {/* Central featured avatar */}
      <motion.div
        className="absolute z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200"
        variants={avatarVariants}
      >
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=200&h=200"
          alt="Central Candidate"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Surrounding satellite avatars */}

      {/* Top Left */}
      <motion.div
        className="absolute top-[10%] left-[15%] z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-orange-200 shadow-lg overflow-hidden bg-gray-200"
        variants={avatarVariants}
      >
        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=150&h=150" alt="Candidate" className="w-full h-full object-cover" />
      </motion.div>

      {/* Top Right */}
      <motion.div
        className="absolute top-[20%] right-[10%] z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-lg overflow-hidden bg-gray-200"
        variants={avatarVariants}
      >
        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=150&h=150" alt="Candidate" className="w-full h-full object-cover" />
      </motion.div>

      {/* Bottom Left */}
      <motion.div
        className="absolute bottom-[20%] left-[10%] z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-white shadow-lg overflow-hidden bg-gray-200"
        variants={avatarVariants}
      >
        <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?fit=crop&w=150&h=150" alt="Candidate" className="w-full h-full object-cover" />
      </motion.div>

      {/* Bottom Right */}
      <motion.div
        className="absolute bottom-[10%] right-[20%] z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-lg overflow-hidden bg-gray-200"
        variants={avatarVariants}
      >
        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fit=crop&w=150&h=150" alt="Candidate" className="w-full h-full object-cover" />
      </motion.div>

    </motion.div>
  );
};

export default RadarSection;
