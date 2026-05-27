// Punto de entrada de la aplicación React.  
// Aquí se monta el componente <App> dentro del div con id "root".
// Se importa también el archivo global de estilos.

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// createRoot requiere el elemento HTML con id 'root'.
// Se envuelve en StrictMode para resaltar prácticas no recomendadas en desarrollo.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
