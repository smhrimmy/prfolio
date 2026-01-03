import React from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../constants';
import { Briefcase } from 'lucide-react';

const Timeline: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto pl-4 md:pl-0">
      <div className="relative border-l-2 border-primary/30 space-y-12 pb-12">
        {RESUME_DATA.experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative pl-8 md:pl-12 group"
          >
            {/* Dot */}
            <div className="absolute -left-[11px] top-0 h-5 w-5 rounded-full bg-dark border-2 border-primary group-hover:scale-125 transition-transform duration-300 shadow-[0_0_10px_rgba(0,242,255,0.5)]" />

            <div className="space-y-2">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                <span className="hidden md:block text-gray-500">•</span>
                <span className="text-primary font-medium">{exp.company}</span>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-400 font-mono mb-4">
                <span className="flex items-center gap-1"><Briefcase size={14} /> {exp.duration}</span>
                <span>|</span>
                <span>{exp.location}</span>
              </div>

              <ul className="space-y-2">
                {exp.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-300">
                    <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;