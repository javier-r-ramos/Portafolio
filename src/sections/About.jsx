// Sección "Sobre Mí" que presenta una breve biografía y habilidades.
// Combina texto, iconos y una imagen con pequeños efectos animados.

import React from 'react';
import { motion } from 'motion/react';
import { User, Shield, Database, Code, Zap, Server } from 'lucide-react';
import photo from '../image/javi.dev.png';
const About = () => {
  return (
    <section id="about" className="py-24 bg-cyber-dark/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Columna de texto e iconos */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-cyber-purple/20 flex items-center justify-center text-cyber-neon border border-cyber-purple/50">
                <User size={24} />
              </div>
              <h2 className="text-3xl font-bold text-white uppercase tracking-tighter">Sobre Mí</h2>
            </div>
            
            <p className="text-lg text-white/70 leading-relaxed mb-6">
              Soy desarrollador Full Stack Junior en Sian Exus, donde construyo funcionalidades backend con PHP y Laravel sobre microservicios, integro APIs y apoyo la implementación de React en el frontend.
            </p>
            <p className="text-lg text-white/70 leading-relaxed mb-8">
              Me interesa comprender los sistemas desde su base, diseñarlos con criterio y usar el software y los datos para mejorar procesos, cuidando la seguridad como parte del trabajo.
            </p>

            {/* Cuadros adicionales con habilidades concretas */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                [Server, 'Backend', 'APIs REST y microservicios con PHP, Laravel y Node.js.'],
                [Code, 'Frontend', 'Interfaces con React, Angular y Next.js.'],
                [Database, 'Bases de datos', 'Modelado relacional y NoSQL.'],
                [Shield, 'Datos y seguridad', 'ETL, ingeniería de datos y fundamentos de ciberseguridad.'],
              ].map(([Icon, title, text]) => (
                <div key={title} className="p-4 rounded-lg bg-cyber-black border border-white/5">
                  <Icon className="text-cyber-neon mb-2" size={20} />
                  <h4 className="text-white font-bold mb-1">{title}</h4>
                  <p className="text-xs text-white/50">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Columna con foto y efectos visuales */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden border-2 border-cyber-purple/30 relative group">
              <img 
                src={photo} 
                alt="Javier Rubiales" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent opacity-60"></div>
              
              {/* Badge flotante animado */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-10 right-10 p-3 bg-cyber-black/80 backdrop-blur-sm border border-cyber-neon/50 rounded-xl"
              >
                <Zap className="text-cyber-neon" size={24} />
              </motion.div>
            </div>
            
            {/* Resplandor de fondo para dar ambiente */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyber-purple/10 blur-[100px] rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
