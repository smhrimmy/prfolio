import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';

const SkillTag: React.FC<{ skill: string; index: number }> = ({ skill, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.05 }}
    whileHover={{ scale: 1.1, z: 20 }}
    className="relative px-4 py-2 bg-white/5 backdrop-blur-md rounded-lg border border-white/10 hover:border-primary/50 text-gray-200 hover:text-white hover:shadow-[0_0_15px_rgba(0,242,255,0.3)] transition-all cursor-default"
  >
    {skill}
  </motion.div>
);

const Skills: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {RESUME_DATA.skills.map((category, catIndex) => (
        <motion.div
          key={catIndex}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: catIndex * 0.2 }}
          className="bg-white/5 p-6 rounded-xl border border-white/5"
        >
          <h3 className="text-xl font-bold text-primary mb-6 border-b border-white/10 pb-2">
            {category.title}
          </h3>
          <div className="flex flex-wrap gap-3">
            {category.skills.map((skill, index) => (
              <SkillTag key={index} skill={skill} index={index} />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Skills;