// Componente de sección de contacto.
// Incluye métodos de contacto estáticos y un formulario con validación y envío a Formspree.

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Linkedin, Github, MessageSquare } from 'lucide-react';

const Contact = () => {
  // Guardamos los valores del formulario en un estado local.
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  // Estado para controlar si se está enviando y el resultado (mensaje/errores).
  const [status, setStatus] = useState({
    submitting: false,
    info: { error: false, msg: null }
  });

  // Maneja la respuesta del servidor después de intentar enviar el formulario.
  const handleServerResponse = (ok, msg) => {
    if (ok) {
      // Si todo salió bien, limpiamos formulario y mostramos mensaje breve.
      setStatus({
        submitting: false,
        info: { error: false, msg: msg }
      });
      setFormState({
        name: '',
        email: '',
        message: ''
      });
      setTimeout(() => setStatus({ submitting: false, info: { error: false, msg: null } }), 5000);
    } else {
      // En caso de error, mostramos el mensaje en rojo.
      setStatus({
        submitting: false,
        info: { error: true, msg: msg }
      });
    }
  };

  // Envía los datos del formulario a Formspree usando fetch.
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ ...status, submitting: true });

    try {
      const response = await fetch('https://formspree.io/f/mpqjyypl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message,
          _subject: `Nuevo mensaje de Portafolio: ${formState.name}`
        })
      });

      const data = await response.json();

      if (response.ok) {
        handleServerResponse(true, 'Transmisión completada con éxito. Te responderé pronto.');
      } else {
        // Manejo de posibles errores detallados provistos por Formspree
        if (data.errors) {
          const errorMsg = data.errors.map(err => err.message).join(', ');
          handleServerResponse(false, errorMsg || 'Error en la transmisión. Inténtalo de nuevo.');
        } else {
          handleServerResponse(false, data.error || 'Error en la transmisión. Inténtalo de nuevo.');
        }
      }
    } catch (error) {
      console.error('Error al enviar formulario:', error);
      handleServerResponse(false, 'Error de conexión con el servidor. Verifica tu conexión a internet.');
    }
  };

  // Métodos adicionales de contacto con ícono, etiqueta y enlace opcional.
  const contactMethods = [
    { 
      icon: MapPin, 
      label: 'Ubicación', 
      value: 'Colombia, Remoto / Híbrido', 
      href: null 
    },
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      value: 'linkedin.com/in/javier-rubiales-ramos-607741350', 
      href: 'https://www.linkedin.com/in/javier-rubiales-ramos-607741350'  
    },
    { 
      icon: Github, 
      label: 'GitHub', 
      value: 'github.com/javier-r-ramos', 
      href: 'https://github.com/javier-r-ramos' 
    },
  ];

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Columna izquierda: enlaces estáticos */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-6">Contactame a través de</h2>
            <p className="text-white/60 mb-12 text-lg">
              ¿Tienes un proyecto en mente o quieres discutir una oportunidad laboral? Mi terminal está siempre abierta para nuevas conexiones.
            </p>

            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target={method.href ? "_blank" : undefined}
                  rel={method.href ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-6 group ${method.href ? 'cursor-pointer' : 'cursor-default'}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-cyber-dark border border-white/5 flex items-center justify-center text-cyber-neon group-hover:neon-border transition-all">
                    <method.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{method.label}</h4>
                    <p className="text-white/50 group-hover:text-cyber-neon transition-colors">{method.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Columna derecha: formulario dinámico */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-cyber-dark p-8 rounded-3xl border border-white/5 relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono text-cyber-neon uppercase tracking-widest mb-2">Nombre</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  className="w-full bg-cyber-black border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-cyber-purple transition-colors"
                  placeholder="Tu nombre..."
                />
              </div>
              
              <div>
                <label className="block text-xs font-mono text-cyber-neon uppercase tracking-widest mb-2">Email</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-cyber-black border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-cyber-purple transition-colors"
                  placeholder="tu@email.com"
                />
              </div>
              
              <div>
                <label className="block text-xs font-mono text-cyber-neon uppercase tracking-widest mb-2">Mensaje</label>
                <textarea 
                  rows="4" 
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-cyber-black border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-cyber-purple transition-colors resize-none"
                  placeholder="¿En qué puedo ayudarte?"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={status.submitting}
                className={`w-full py-4 bg-cyber-purple text-white font-bold rounded-lg neon-border flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all ${status.submitting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {status.submitting ? 'PROCESANDO...' : status.info.msg ? 'MENSAJE ENVIADO' : 'ENVIAR TRANSMISIÓN'}
                <Send size={18} />
              </button>
            </form>

            {/* Mensaje de estado debajo del formulario */}
            {status.info.msg && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`absolute -bottom-12 left-0 w-full text-center font-mono text-sm ${status.info.error ? 'text-red-500' : 'text-cyber-neon'}`}
              >
                {status.info.msg}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
