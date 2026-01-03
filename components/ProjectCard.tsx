import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { Project } from '../types';
import { ExternalLink, Layers } from 'lucide-react';

const ROTATION_RANGE = 20;
const HALF_ROTATION_RANGE = ROTATION_RANGE / 2;

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x);
  const ySpring = useSpring(y);

  const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left) * ROTATION_RANGE / width - HALF_ROTATION_RANGE;
    const mouseY = (e.clientY - rect.top) * ROTATION_RANGE / height - HALF_ROTATION_RANGE;

    x.set(mouseY * -1);
    y.set(mouseX);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        transform,
      }}
      className="relative h-96 w-full rounded-xl bg-gradient-to-br from-white/10 to-white/0 p-6 border border-white/10 backdrop-blur-sm group"
    >
      <div 
        style={{ transform: "translateZ(75px)" }}
        className="absolute inset-4 grid place-content-center rounded-xl bg-dark/50 shadow-lg p-6 border border-primary/20 group-hover:border-primary/50 transition-colors"
      >
        <div className="space-y-4 text-center">
            <div className="mx-auto w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary mb-4">
                <Layers size={24} />
            </div>
          <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">
            {project.name}
          </h3>
          <p className="text-sm text-gray-400">
            {project.type}
          </p>
          <p className="text-gray-300 line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 justify-center pt-2">
            {project.tech.split(',').map((t, i) => (
                <span key={i} className="px-2 py-1 text-xs bg-white/5 rounded border border-white/10 text-primary">
                    {t.trim()}
                </span>
            ))}
          </div>
          {project.demoLink && (
            <a 
                href={project.demoLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-white mt-4 transition-colors"
            >
                Live Demo <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;