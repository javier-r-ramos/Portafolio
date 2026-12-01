// Diagrama animado: cómo viaja una petición entre las capas con las que trabajo.
import React from 'react';
import { motion } from 'motion/react';

const layers = [
  ['Cliente', 'React · Angular'],
  ['API', 'REST · Microservicios'],
  ['Servicios', 'Laravel · Node.js'],
  ['Datos', 'SQL · MongoDB'],
];

const Flow = () => (
  <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-10 max-w-4xl mx-auto" aria-label="Cliente, API, servicios y datos">
    {layers.map(([title, text], i) => (
      <div key={title} className="relative">
        <motion.div
          animate={{ borderColor: ['rgba(127,0,255,0.25)', 'rgba(168,85,247,1)', 'rgba(127,0,255,0.25)'] }}
          transition={{ duration: 3.2, delay: i * 0.8, repeat: Infinity }}
          className="h-full rounded-xl border bg-cyber-dark/80 px-3 py-4"
        >
          <div className="font-mono text-xs text-cyber-neon uppercase tracking-widest mb-1">{title}</div>
          <div className="text-sm text-white/70">{text}</div>
        </motion.div>
        {i < layers.length - 1 && (
          <div className="hidden lg:block absolute top-1/2 left-full w-10 h-px bg-cyber-purple/40">
            <motion.span
              animate={{ left: ['0%', '100%'] }}
              transition={{ duration: 1.4, delay: i * 0.4, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-1 -ml-1 w-2 h-2 rounded-full bg-cyber-neon"
            />
          </div>
        )}
      </div>
    ))}
  </div>
);

export default Flow;
