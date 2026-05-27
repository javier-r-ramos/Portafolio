// Sección "Hero" de la página principal que actúa como pantalla de bienvenida.
// Incluye nombre, animación de máquina de escribir, botones y menú de descarga de CV.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Typewriter from 'typewriter-effect';
import { ChevronRight, Download, FileText, X } from 'lucide-react';

const Hero = () => {
  // Estado para controlar si se muestra el menú de selección de CV.
  const [showCvMenu, setShowCvMenu] = useState(false);

  // Lista de currículos disponibles con ruta, nombre y etiqueta.
  const cvs = [
    {
      name: 'CV Spanish',
      file: '/assets/JavierRubiales_CV_2026.pdf',
      label: 'Español'
    },
    {
      name: 'CV English',
      file: '/assets/JavierRubiales_CV_2026_ingles.pdf',
      label: 'Inglés'
    }
  ];

  // Función que simula la descarga del CV creando un enlace temporal.
  const handleDownloadCV = (cvFile) => {
    const link = document.createElement('a');
    link.href = cvFile;
    link.download = cvFile.split('/').pop();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Cerrar el menú después de iniciar descarga
    setShowCvMenu(false);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden cyber-grid">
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
                  'Software Developer',
                  'Cybersecurity principles',
                  'Data engineering'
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
            
            <div className="relative">
              <motion.button
                onClick={() => setShowCvMenu(!showCvMenu)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white/20 text-white font-bold rounded-sm hover:bg-white/5 flex items-center gap-2"
              >
                DESCARGAR CV
                <Download size={20} />
              </motion.button>

              {/* Menú desplegable con opciones de CV, animado con AnimatePresence */}
              <AnimatePresence>
                {showCvMenu && (
                  <>
                    {/* Fondo semitransparente para cerrar al hacer clic fuera */}
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setShowCvMenu(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-cyber-dark border border-cyber-purple/30 rounded-lg p-2 min-w-[200px] z-50 shadow-2xl neon-border"
                    >
                      <div className="flex items-center justify-between mb-2 px-2">
                        <span className="text-xs font-mono text-cyber-neon uppercase">Selecciona CV</span>
                        <button
                          onClick={() => setShowCvMenu(false)}
                          className="text-white/60 hover:text-white transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <div className="space-y-1">
                        {cvs.map((cv, index) => (
                          <motion.button
                            key={cv.file}
                            onClick={() => handleDownloadCV(cv.file)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full text-left px-4 py-3 bg-cyber-black hover:bg-cyber-purple/20 rounded-md border border-white/5 hover:border-cyber-purple/50 transition-all flex items-center gap-3 group"
                          >
                            <FileText size={18} className="text-cyber-neon" />
                            <div>
                              <div className="text-white font-bold text-sm">{cv.label}</div>
                              <div className="text-xs text-white/50">{cv.name}</div>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Elemento decorativo extra con texto vertical */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="text-[10px] font-mono text-cyber-neon/30 vertical-rl tracking-[0.5em] uppercase">
          Estado del sistema: Functional // Seguridad: Alta
        </div>
      </div>
    </section>
  );
};

export default Hero;
