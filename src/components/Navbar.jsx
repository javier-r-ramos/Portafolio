// Componente de barra de navegación fija que cambia según el scroll
// y destaca la sección activa. Soporta versión de escritorio y móvil.

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Terminal } from 'lucide-react';

const Navbar = () => {
  // Estado para controlar menú móvil abierto/cerrado
  const [isOpen, setIsOpen] = useState(false);
  // Estado para saber si se ha hecho scroll suficiente para aplicar estilo
  const [scrolled, setScrolled] = useState(false);
  // Sección actualmente visible en el viewport
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Detectar sección activa basándose en su rectángulo
      const sections = ['home', 'about', 'experience', 'tech', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lista de links de navegación con nombre, href y id de sección
  const navLinks = [
    { name: 'Inicio', href: '#home', id: 'home' },
    { name: 'Sobre Mí', href: '#about', id: 'about' },
    { name: 'Experiencia', href: '#experience', id: 'experience' },
    { name: 'Tecnologías', href: '#tech', id: 'tech' },
    { name: 'Proyectos', href: '#projects', id: 'projects' },
    { name: 'Contacto', href: '#contact', id: 'contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo/identidad */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-cyber-neon font-bold text-xl tracking-tighter"
        >
          <Terminal size={24} />
          <span>JAVIER.DEV</span>
        </motion.div>

        {/* Navegación para escritorio */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-widest transition-colors hover:text-cyber-neon ${activeSection === link.id ? 'text-cyber-neon neon-text' : 'text-white/60'}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Botón para alternar menú móvil */}
        <button className="lg:hidden text-white" aria-label="Menú" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Menú móvil que aparece debajo cuando isOpen es true */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-full left-0 w-full bg-cyber-dark border-b border-cyber-purple/30 p-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-lg font-medium uppercase tracking-widest ${activeSection === link.id ? 'text-cyber-neon' : 'text-white/60'}`}
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
