import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { ChevronDown, Github, Linkedin, Mail, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative z-10 h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="max-w-4xl w-full text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative inline-block"
        >
          <h2 className="text-xl md:text-2xl text-primary font-bold tracking-widest uppercase mb-4">
            Portfolio
          </h2>
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 pb-2">
            {RESUME_DATA.name}
          </h1>
          <motion.div 
            className="absolute -inset-2 bg-primary/20 blur-xl -z-10 rounded-full"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
        >
          {RESUME_DATA.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="flex justify-center gap-6"
        >
          <a href={RESUME_DATA.contact.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-primary/20 rounded-full transition-colors border border-white/10 hover:border-primary/50 text-white">
            <Linkedin size={24} />
          </a>
          <a href={`mailto:${RESUME_DATA.contact.email}`} className="p-3 bg-white/5 hover:bg-primary/20 rounded-full transition-colors border border-white/10 hover:border-primary/50 text-white">
            <Mail size={24} />
          </a>
          <a href={RESUME_DATA.contact.portfolio} target="_blank" rel="noreferrer" className="p-3 bg-white/5 hover:bg-primary/20 rounded-full transition-colors border border-white/10 hover:border-primary/50 text-white">
            <Globe size={24} />
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10"
      >
        <ChevronDown size={32} className="text-primary/70" />
      </motion.div>
    </section>
  );
};

export default Hero;