import React from 'react';
import { motion } from 'framer-motion';

const LinkButton = ({ href, icon, color, children }) => {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        ${color} 
        w-full flex items-center justify-center 
        px-6 py-4 rounded-xl 
        text-white font-medium 
        shadow-lg hover:shadow-xl 
        transition-all duration-300 
        transform hover:scale-105
        active:scale-95
      `}
      whileHover={{ 
        scale: 1.05,
        transition: { type: "spring", stiffness: 400, damping: 10 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="mr-3">{icon}</span>
      {children}
    </motion.a>
  );
};

export default LinkButton;