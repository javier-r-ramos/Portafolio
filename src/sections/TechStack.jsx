// Sección que muestra las tecnologías y herramientas del desarrollador.
// Utiliza react-icons para los íconos y motion/react para animaciones suaves.

import React from 'react';
import { motion } from 'motion/react';
// Importación de íconos de la biblioteca react-icons para cada tecnología.
import {
  SiPython, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiAngular, SiHtml5, SiTailwindcss,
  SiPhp, SiLaravel, SiNodedotjs, SiExpress, SiSpringboot,
  SiPostgresql, SiMysql, SiMongodb, SiSupabase, SiPrisma, SiGit, SiGithub,
} from 'react-icons/si';

// Tecnologías agrupadas por capa.
const groups = [
  { title: 'Frontend', techs: [
    ['React', SiReact, '#61dafb'], ['Angular', SiAngular, '#e23237'], ['Next.js', SiNextdotjs, '#ffffff'],
    ['JavaScript', SiJavascript, '#f7df1e'], ['TypeScript', SiTypescript, '#3178c6'], ['HTML5', SiHtml5, '#e34f26'], ['Tailwind', SiTailwindcss, '#38bdf8'] ] },
  { title: 'Backend', techs: [
    ['PHP', SiPhp, '#8892be'], ['Laravel', SiLaravel, '#ff2d20'], ['Node.js', SiNodedotjs, '#5fa04e'],
    ['Express', SiExpress, '#ffffff'], ['Python', SiPython, '#4b8bbe'], ['Spring Boot (básico)', SiSpringboot, '#6db33f'] ] },
  { title: 'Bases de datos', techs: [
    ['PostgreSQL', SiPostgresql, '#6f9fd8'], ['MySQL', SiMysql, '#5d9fc2'], ['MongoDB (NoSQL)', SiMongodb, '#47a248'],
    ['Supabase', SiSupabase, '#3ecf8e'], ['Prisma', SiPrisma, '#ffffff'] ] },
  { title: 'Herramientas y prácticas', techs: [ ['Git', SiGit, '#f05032'], ['GitHub', SiGithub, '#ffffff'] ],
    extra: ['APIs REST', 'Microservicios', 'ETL', 'Modelado de datos', 'POO', 'Scrum', 'Kanban'] },
];

const TechStack = () => {
  return (
    <section id="tech" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Stack Tecnológico</h2>
          <div className="w-24 h-1 bg-cyber-purple mx-auto"></div>
        </div>

        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-cyber-neon uppercase tracking-widest text-sm mb-4">/ {group.title}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
                {group.techs.map(([name, Icon, color], index) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -6, borderColor: color, boxShadow: `0 0 20px ${color}33` }}
                    className="p-5 bg-cyber-dark border border-white/5 rounded-2xl flex flex-col items-center gap-3 text-center"
                  >
                    <Icon size={36} style={{ color }} />
                    <span className="text-xs font-mono text-white/70 uppercase tracking-wider">{name}</span>
                  </motion.div>
                ))}
              </div>
              {group.extra && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {group.extra.map((item) => (
                    <span key={item} className="text-xs font-mono px-3 py-2 bg-cyber-purple/10 text-cyber-neon border border-cyber-purple/30 rounded uppercase">{item}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
