import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Background from './components/3d/Background';
import Hero from './components/Hero';
import ProjectCard from './components/ProjectCard';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import { RESUME_DATA } from './constants';
import { Award, GraduationCap, Code, User, Phone } from 'lucide-react';

const SectionTitle: React.FC<{ title: string; subtitle: string; icon: React.ReactNode }> = ({ title, subtitle, icon }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ margin: "-100px" }}
    className="mb-12 flex items-center gap-4"
  >
    <div className="p-3 bg-primary/10 rounded-lg text-primary">
      {icon}
    </div>
    <div>
      <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
      <p className="text-gray-400 mt-1">{subtitle}</p>
    </div>
  </motion.div>
);

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="bg-dark min-h-screen text-white selection:bg-primary/30 selection:text-white">
      <Background />
      
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary origin-left z-50"
        style={{ scaleX }}
      />

      <Hero />

      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-24 space-y-32">
        
        {/* Experience Section */}
        <section id="experience">
          <SectionTitle 
            title="Experience" 
            subtitle="My professional journey & career history"
            icon={<User size={32} />}
          />
          <Timeline />
        </section>

        {/* Projects Section */}
        <section id="projects">
          <SectionTitle 
            title="Projects" 
            subtitle="Innovative solutions & experimental builds"
            icon={<Code size={32} />}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
            {RESUME_DATA.projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills">
          <SectionTitle 
            title="Skills & Expertise" 
            subtitle="Technologies and tools I work with"
            icon={<Award size={32} />}
          />
          <Skills />
        </section>

        {/* Education & Certs Grid */}
        <section id="education">
          <SectionTitle 
            title="Education" 
            subtitle="Academic background & Certifications"
            icon={<GraduationCap size={32} />}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-primary mb-4">Academic</h3>
              {RESUME_DATA.education.map((edu, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="p-6 bg-white/5 border border-white/5 hover:border-primary/30 rounded-xl transition-colors"
                >
                  <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                  <p className="text-primary/80">{edu.institution}</p>
                  <div className="flex justify-between mt-2 text-sm text-gray-400">
                    <span>{edu.location}</span>
                    <span>{edu.graduation}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-secondary mb-4">Certifications</h3>
              <div className="space-y-4">
                {RESUME_DATA.certifications.map((cert, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 bg-gradient-to-r from-white/5 to-transparent border-l-4 border-secondary rounded-r-xl"
                  >
                    <p className="text-gray-200">{cert}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer/Contact */}
        <footer className="border-t border-white/10 pt-12 pb-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold text-white mb-2">Let's Connect</h2>
                    <p className="text-gray-400">Open to opportunities in Full Stack Development</p>
                </div>
                <div className="flex gap-4">
                    <a href={`tel:${RESUME_DATA.contact.phone}`} className="flex items-center gap-2 px-6 py-3 bg-primary text-dark font-bold rounded-full hover:bg-white transition-colors">
                        <Phone size={18} /> Call Me
                    </a>
                    <a href={`mailto:${RESUME_DATA.contact.email}`} className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full hover:bg-white/10 transition-colors">
                        Email Me
                    </a>
                </div>
            </div>
            <div className="mt-12 text-center text-sm text-gray-600">
                © {new Date().getFullYear()} {RESUME_DATA.name}. All rights reserved.
            </div>
        </footer>

      </main>
    </div>
  );
}

export default App;