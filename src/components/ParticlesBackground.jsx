// Componente que dibuja partículas flotantes en un canvas como fondo visual.
// Usa hooks para inicializar el canvas y manejar la animación.

import React, { useEffect, useRef } from 'react';

const ParticlesBackground = () => {
  // Referencia al elemento canvas
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Ajusta el tamaño del canvas al del viewport
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const particles = [];
    const particleCount = 100;

    // Clase interna para representar una partícula
    class Particle {
      constructor() {
        this.reset();
      }

      // Inicializa o reinicia la posición y propiedades de la partícula
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      // Actualiza posición, reinicia si sale del área visible
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.reset();
        }
      }

      // Dibuja la partícula en el canvas con color violeta semitransparente
      draw() {
        ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crear partículas iniciales
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Función de animación que borra el canvas y redibuja
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup cuando el componente se desmonta
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Canvas ocupa toda la pantalla, no interfiere con eventos pointer
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-40"
    />
  );
};

export default ParticlesBackground;
