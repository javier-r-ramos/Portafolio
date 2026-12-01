import fitmapImage from "../image/fitmap_foto.png";
import barberImage from "../image/barber_foto.png";
import capitaliaImage from "../image/capitalia_foto.png";

// status: texto de la etiqueta. Los enlaces que no existan se omiten y no se muestran.
export const projects = [
  {
    id: 1,
    title: "SIGEV – Sistema de Gestión",
    status: "En desarrollo",
    context: "Universidad del Valle",
    description: "Sistema web para centralizar registros y procesos que se llevaban de forma manual, con roles de usuario, reportes y trazabilidad de los cambios.",
    tags: ["React", "Laravel", "PostgreSQL", "Git"],
  },
  {
    id: 2,
    title: "SIPAC",
    status: "Privado",
    context: "Proyecto colaborativo con el SENA",
    description: "Software desarrollado para el SENA como cliente institucional: levantamiento de requerimientos, entregas por etapas y ajustes según retroalimentación.",
    tags: ["Java", "Spring Boot", "React", "API REST"],
  },
  {
    id: 3,
    title: "Market Express",
    status: "En línea",
    context: "Gestión para tiendas de barrio",
    description: "Inventario con códigos QR y de barras, punto de venta, lectura de facturas con OCR, caja y reportes.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase"],
    github: "https://github.com/javier-r-ramos/market-express",
    demo: "https://market-express.vercel.app/",
  },
  {
    id: 4,
    title: "FitMap",
    status: "En línea",
    context: "Proyecto colaborativo",
    description: "Plataforma de eventos deportivos sobre un mapa, con geolocalización, roles y verificación de usuarios.",
    image: fitmapImage,
    tags: ["React", "Leaflet", "Node.js", "Express", "MySQL"],
    github: "https://github.com/javier-r-ramos/FitMap_fronted",
    demo: "https://fitma.netlify.app/",
  },
  {
    id: 5,
    title: "Barber Web",
    status: "En línea",
    context: "Proyecto independiente",
    description: "Gestión de barberías: empleados, agenda de citas, puntos de fidelización e inicio de sesión con Google.",
    image: barberImage,
    tags: ["React", "TypeScript", "Supabase", "OAuth"],
    github: "https://github.com/javier-r-ramos/Barber_app",
    demo: "https://barberjr.netlify.app/",
  },
  {
    id: 6,
    title: "Capitalia",
    status: "En línea",
    context: "Finanzas personales",
    description: "Aplicación web y móvil de gestión financiera personal; por ahora, una versión visual en web para registrar gastos e ingresos.",
    image: capitaliaImage,
    tags: ["TypeScript", "React", "Framer Motion", "Tailwind"],
    demo: "https://capitaliaa.netlify.app/",
  },
  {
    id: 7,
    title: "Guardianes del Corazón",
    status: "Privado",
    context: "Impacto social",
    description: "Sitio web que da a una fundación un canal propio de difusión, diseñado para usuarios sin perfil técnico.",
    tags: ["Angular", "HTML5", "CSS3", "Supabase"],
  },
];
