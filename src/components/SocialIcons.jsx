import React from 'react';
import { motion } from 'framer-motion';
import { socialLinks } from '../Data';
const SocialIcons = () => {
  return (
    <div className="flex justify-center space-x-6 mt-8">
      {socialLinks.map((social, index) => (
        <motion.a
          key={index}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-gray-200 transition-colors duration-300"
          whileHover={{ 
            scale: 1.2,
            rotate: 5,
            transition: { type: "spring", stiffness: 300 }
          }}
          whileTap={{ scale: 0.9 }}
        >
          {social.icon}
        </motion.a>
      ))}
    </div>
  );
};

export default SocialIcons;