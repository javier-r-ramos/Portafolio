// Este archivo representa el componente raíz de la aplicación React.
// Aquí se ensamblan todos los componentes principales que forman la página.

import React from 'react';
// Importación de la barra de navegación fija en la parte superior.
import Navbar from './components/Navbar';
// Secciones principales de la página, organizadas verticalmente.
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import TechStack from './sections/TechStack';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
// Pie de página con enlaces sociales y derechos reservados.
import Footer from './components/Footer';
// Fondo de partículas animadas que aparece detrás de todo el contenido.
import ParticlesBackground from './components/ParticlesBackground';

// Componente funcional principal de la aplicación.
export default function App() {
  return (
    // Contenedor principal con relative para posicionar elementos absolutos.
    // min-h-screen asegura que ocupe al menos la altura completa de la ventana.
    <div className="relative min-h-screen">
      {/* Fondo animado de partículas */}
      <ParticlesBackground />
      {/* Barra de navegación fija */}
      <Navbar />
      {/* Resto del contenido de la página en un <main> semántico */}
      <main>
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Projects />
        <Contact />
      </main>
      {/* Footer global */}
      <Footer />
      
      {/* Overlay para cursor personalizado opcional; actualmente oculto en pantallas grandes */}
      <div className="fixed inset-0 pointer-events-none z-[9999] mix-blend-difference hidden lg:block">
        {/* Implementa tu propio cursor dentro de este div si lo deseas */}
      </div>
    </div>
  );
}
