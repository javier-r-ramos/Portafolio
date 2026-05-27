// Pie de página global con identidad, derechos reservados y enlaces sociales.

import React from 'react';
import { Github, Linkedin, Twitter, Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-cyber-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Logo/identidad en el footer */}
          <div className="flex items-center gap-2 text-cyber-neon font-bold text-lg tracking-tighter">
            <Terminal size={20} />
            <span>JAVIER.DEV</span>
          </div>

          {/* Texto de derechos reservados dinámico con año actual */}
          <div className="text-white/40 text-sm font-mono">
            © {new Date().getFullYear()} JAVIER RUBIALES RAMOS // TODOS LOS DERECHOS RESERVADOS
          </div>

          {/* Enlaces a redes sociales con accesibilidad aria-labels */}
          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/in/javier-rubiales-ramos-607741350" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-cyber-neon transition-colors" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="https://github.com/javier-r-ramos" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-cyber-neon transition-colors" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://twitter.com/tu-usuario" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-cyber-neon transition-colors" aria-label="Twitter">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
