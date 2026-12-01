// Sección "Hero" de la página principal que actúa como pantalla de bienvenida.
// Incluye nombre, animación de máquina de escribir y botones principales.

import React from 'react';
import Flow from '../components/Flow';
import { motion } from 'motion/react';
import Typewriter from 'typewriter-effect';
import { ChevronRight, Download } from 'lucide-react';

const Hero = () => {

  const cv = '/assets/CV_Javier_Rubiales_Ramos.pdf';

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden cyber-grid">
      <div className="max-w-7xl mx-auto px-6 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Línea de texto pequeño superior */}
          <h2 className="text-cyber-neon font-mono text-lg tracking-[0.3em] mb-4 uppercase">
            Protocolo de Iniciación
          </h2>
          {/* Nombre y apellido con degradado en el apellido */}
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 tracking-tighter leading-none">
            JAVIER <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-purple to-cyber-neon">RUBIALES</span>
          </h1>
          
          {/* Animación de máquina de escribir con roles/temas */}
          <div className="text-xl md:text-3xl font-mono text-white/80 mb-12 h-12">
            <Typewriter
              options={{
                strings: [
                  'Desarrollador Full Stack Junior',
                  'PHP · Laravel · React',
                  'APIs REST y microservicios',
                  'Ingeniería de Datos'
                ],
                autoStart: true,
                loop: true,
                deleteSpeed: 50,
              }}
            />
          </div>

          {/* Botones principales: ver proyectos y descargar CV */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-cyber-purple text-white font-bold rounded-sm neon-border flex items-center gap-2 group"
            >
              VER PROYECTOS
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            
            <motion.a
              href={cv}
              download
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-white/20 text-white font-bold rounded-sm hover:bg-white/5 flex items-center gap-2"
            >
              DESCARGAR CV
              <Download size={20} />
            </motion.a>
          </div>

          <Flow />
        </motion.div>
      </div>

      {/* Elemento decorativo extra con texto vertical */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="text-[10px] font-mono text-cyber-neon/30 vertical-rl tracking-[0.5em] uppercase">
          Estado del sistema: 200 OK
        </div>
      </div>
    </section>
  );
};

export default Hero;
