// Sección que lista proyectos personales utilizando los datos importados.
// Cada tarjeta incluye imagen, título, descripción, etiquetas y enlaces.

import React from 'react';
import { motion } from 'motion/react';
// Arreglo de proyectos definido en src/data/projects.js
import { projects } from '../data/projects';
// Íconos para enlaces a GitHub y vista previa externa.
import { Github, ExternalLink, FolderCode } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-cyber-dark/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Encabezado con título y subtítulo */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">Proyectos</h2>
            <p className="text-white/50 font-mono">/ Explorando la frontera digital</p>
          </div>
          {/* Línea divisoria visible en pantallas medianas hacia arriba */}
          <div className="hidden md:block h-px flex-1 bg-white/10 mx-12 mb-4"></div>
        </div>

        {/* Grid de tarjetas responsivo */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              // Animación de aparición con retraso incremental
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-cyber-dark rounded-3xl overflow-hidden border border-white/5 hover:border-cyber-purple/50 transition-all duration-500"
            >
              {/* Imagen del proyecto; si no hay captura, se muestra una portada con su nombre */}
              <div className="aspect-video overflow-hidden relative">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full cyber-grid bg-gradient-to-br from-cyber-purple/30 to-cyber-black flex flex-col items-center justify-center gap-4 px-6 text-center">
                    <FolderCode size={44} className="text-cyber-neon" />
                    <span className="font-mono text-white/80 uppercase tracking-widest">{project.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-cyber-black/20 group-hover:bg-transparent transition-colors"></div>
                <span className="absolute top-4 left-4 text-[11px] font-mono px-3 py-1 rounded-full bg-cyber-black/85 border border-cyber-neon/50 text-cyber-neon uppercase">
                  {project.status}
                </span>
              </div>

              {/* Contenido textual dentro de la tarjeta */}
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-1 bg-cyber-purple/10 text-cyber-neon border border-cyber-purple/30 rounded uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyber-neon transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-xs font-mono text-white/40 uppercase tracking-widest mb-3">{project.context}</p>
                <p className="text-white/60 mb-8">
                  {project.description}
                </p>

                {/* Botones de GitHub y demo en vivo */}
                <div className="flex items-center gap-6">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white transition-colors">
                      <Github size={18} /> GITHUB
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-bold text-cyber-neon hover:neon-text transition-colors">
                      <ExternalLink size={18} /> VER DEMO
                    </a>
                  )}
                </div>
              </div>
              
              {/* Decoración en la esquina superior derecha */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-cyber-purple/10 translate-x-6 -translate-y-6 rotate-45 group-hover:bg-cyber-purple/30 transition-colors"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
