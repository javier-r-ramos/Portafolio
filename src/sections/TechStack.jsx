// Sección que muestra las tecnologías y herramientas del desarrollador.
// Utiliza react-icons para los íconos y motion/react para animaciones suaves.

import React from 'react';
import { motion } from 'motion/react';
// Importación de íconos de la biblioteca react-icons para cada tecnología.
import { 
  SiPython,
  SiJavascript, 
  SiReact, 
  SiHtml5,  
  SiPostgresql, 
  SiGit, 
  SiTypescript
} from 'react-icons/si';


const TechStack = () => {
  // Lista de tecnologías con nombre, componente de ícono y color representativo.
  const techs = [
    { name: 'Python', icon: SiPython, color: '#3776ab' },
    { name: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
    { name: 'React', icon: SiReact, color: '#61dafb' },
    { name: 'HTML5', icon: SiHtml5, color: '#e34f26' },
    { name: 'SQL', icon: SiPostgresql, color: '#336791' },
    { name: 'Git', icon: SiGit, color: '#f05032' },
    { name: 'Typescript', icon: SiTypescript, color: '#3178c6' },
  ];

  return (
    // Sección envolvente con padding y overflow oculto para animaciones.
    <section id="tech" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Encabezado de la sección */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Stack Tecnológico</h2>
          <div className="w-24 h-1 bg-cyber-purple mx-auto"></div>
        </div>

        {/* Grid responsivo que adapta el número de columnas según el ancho. */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {techs.map((tech, index) => (
            <motion.div
              key={tech.name}
              // Animación inicial al aparecer en el viewport.
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              // Efecto hover: se eleva, cambia borde y agrega sombra de color.
              whileHover={{ 
                y: -10,
                borderColor: tech.color,
                boxShadow: `0 0 20px ${tech.color}33`
              }}
              className="p-8 bg-cyber-dark border border-white/5 rounded-2xl flex flex-col items-center justify-center gap-4 transition-all duration-300 group"
            >
              {/* Ícono dinámico basado en el objeto tech */}
              <tech.icon size={48} className="text-white/40 group-hover:text-white transition-colors duration-300" style={{ color: tech.color }} />
              <span className="text-sm font-mono text-white/60 group-hover:text-white uppercase tracking-widest">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
