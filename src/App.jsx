import React from "react";
import { motion } from "framer-motion";
import Header from "./components/Header";
import LinkButton from "./components/LinkButton";
import SocialIcons from "./components/SocialIcons";
import { links, profile, socialLinks } from "./Data";

function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: -100,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12,
      },
    },
  };
return (
  <div className="min-h-screen bg-gradient-to-b from-amber-700 via-stone-800 to-stone-900 overflow-x-hidden flex flex-col">
  <div className="max-w-md mx-auto flex-1 flex flex-col justify-center py-6 px-4">
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
    >
      <Header profile={profile} />
    </motion.div>

    <motion.div
      className="space-y-4 mt-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {links.map((link, index) => (
        <motion.div key={index} variants={itemVariants}>
          <LinkButton href={link.url} icon={link.icon} color={link.color}>
            {link.title}
          </LinkButton>
        </motion.div>
      ))}
    </motion.div>

    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="mt-6"
    >
      <SocialIcons />
    </motion.div>
  </div>

  {/* Footer selalu di bawah */}
  <motion.footer
    className="text-center text-white text-sm py-4 opacity-80"
    initial={{ opacity: 0 }}
    animate={{ opacity: 0.8 }}
    transition={{ delay: 1.5, duration: 0.5 }}
  >
    <p>&copy; {new Date().getFullYear()} Jati Rasa. All rights reserved.</p>
  </motion.footer>
</div>

);
}

export default App;
