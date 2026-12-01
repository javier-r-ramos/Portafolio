// Experiencia laboral, formación y certificaciones.
import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const courses = [
  'Data Storage Essentials', 'Inteligencia Artificial con Python', 'Ingeniería para el Procesamiento Masivo de Datos',
  'Visualización de Datos Masivos', 'Web Scraping', 'Cloud Computing con Azure',
];

const Card = ({ icon: Icon, label, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-cyber-dark border border-white/5 hover:border-cyber-purple/50 rounded-3xl p-8 transition-colors"
  >
    <div className="flex items-center gap-3 text-cyber-neon font-mono text-sm uppercase tracking-widest mb-6">
      <Icon size={20} /> {label}
    </div>
    {children}
  </motion.div>
);

const Entry = ({ title, place, date }) => (
  <div className="border-l-2 border-cyber-purple pl-4 mb-6 last:mb-0">
    <h3 className="text-white font-bold">{title}</h3>
    <p className="text-white/60 text-sm">{place}</p>
    <p className="text-cyber-neon font-mono text-xs mt-1">{date}</p>
  </div>
);

const Experience = () => (
  <section id="experience" className="py-24">
    <div className="max-w-7xl mx-auto px-6">
      <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">Experiencia y formación</h2>
      <p className="text-white/50 font-mono mb-12">/ Dónde he trabajado y qué he estudiado</p>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card icon={Briefcase} label="Experiencia">
          <Entry title="Desarrollador Full Stack Junior" place="Sian Exus · Cali, Colombia" date="Sep 2026 – Actualidad" />
          <ul className="list-disc pl-5 space-y-2 text-white/60 text-sm">
            <li>Funcionalidades backend en PHP y Laravel sobre una arquitectura de microservicios.</li>
            <li>Consumo e integración de APIs entre servicios, cuidando la consistencia de la información.</li>
            <li>Apoyo en la implementación de React en el frontend del producto.</li>
            <li>Git y GitHub: ramas, pull requests y gestión de versiones.</li>
          </ul>
        </Card>

        <Card icon={GraduationCap} label="Educación">
          <Entry title="Tecnología en Desarrollo de Software" place="Universidad del Valle, sede Tuluá" date="Etapa final" />
          <Entry title="Diplomado Internacional en Ingeniería de Datos (720 horas)" place="GEM Educa (Perú), en convenio con Florida Global University" date="Feb 2026 – Ago 2026" />
        </Card>

        <div className="lg:col-span-2">
          <Card icon={Award} label="Certificaciones">
            <p className="text-white/60 text-sm mb-4">Cursos del diplomado, 120 horas cada uno · GEM Educa · 2026</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {courses.map((course) => (
                <div key={course} className="rounded-lg border border-cyber-purple/30 bg-cyber-purple/10 px-4 py-3 text-sm text-white/80">{course}</div>
              ))}
            </div>
            <Entry title="Introducción a la Ciberseguridad" place="Cisco Networking Academy" date="Ene 2026" />
          </Card>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
