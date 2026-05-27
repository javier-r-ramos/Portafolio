import fitmapImage from "../image/fitmap_foto.png";
import barberImage from "../image/barber_foto.png";
import capitaliaImage from "../image/capitalia_foto.png";
export const projects = [
  {
    id: 1,
    title: "FitMap web app",
    description: "Plataforma social para actividad física y eventos deportivos con integracion de mapas y geolocalizacion.",
    image: fitmapImage,
    tags: ["Javascript", "React", "Node.js", "myhpsql"],
    github: "https://github.com/javier-r-ramos/FitMap_fronted",
    github_backend: "https://github.com/javier-r-ramos/FitMap_backend",
    demo: "https://fitma.netlify.app/" 
  },
  {
    id: 2,
    title: "Barber web app",
    description: "Sistema de gestión, reservas para barberías y sistema de puntos de fidelización para clientes.",
    image: barberImage,
    tags: ["React", "TYPESCRIPT", "Node.js", "SQL", "supabase", "netlify"],
    github: "https://github.com/javier-r-ramos/Barber_app",
    demo: "https://barberjr.netlify.app/" 
  },
  {
    id: 3,
    title: "Capitalia",
    description: "Aplicación web y móvil de gestión financiera personal por ahora solo visual y web para agregar gastos e ingresos.",
    image: capitaliaImage,
    tags: ["Typescript", "React", "Framer Motion", "Tailwind", "GOOGLE AI STUDIO"],
    github: "https://github.com/javier-r-ramos/Capitalia",
    demo: "https://capitaliaa.netlify.app/" 
  }
  
];
