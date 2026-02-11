import React from "react";
import "./scrollNav.css";

export default function ScrollNav() {
  
  const handleScroll = (direction) => {
    // 1. Buscamos todas las secciones
    const sections = Array.from(document.querySelectorAll(".snap-section"));
    
    // 2. Encontramos cuál es la sección que está "activa" (la más cercana al top de la pantalla)
    let currentIndex = 0;
    let minDistance = Infinity;

    sections.forEach((section, index) => {
      // getBoundingClientRect().top nos dice la distancia del elemento al borde superior de la ventana
      // Usamos Math.abs para ver qué tan cerca está de 0 (el top)
      const dist = Math.abs(section.getBoundingClientRect().top);
      
      // Si la distancia es menor a la que teníamos registrada, esta es la sección actual
      // (Usamos un umbral de < 50px por si no está alineada perfectamente)
      if (dist < minDistance) {
        minDistance = dist;
        currentIndex = index;
      }
    });

    // 3. Calculamos el destino
    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;

    // 4. Validamos que no se salga de los límites
    if (targetIndex < 0) targetIndex = 0;
    if (targetIndex >= sections.length) targetIndex = sections.length - 1;

    // 5. Hacemos el scroll suave a esa sección
    sections[targetIndex].scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="rp-scroll-nav">
      
      {/* Botón Subir */}
      <button 
        className="rp-nav-btn rp-nav-btn--up" 
        onClick={() => handleScroll("up")}
        aria-label="Subir"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 15L12 9L6 15" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Línea divisoria decorativa */}
      <div className="rp-nav-divider" />

      {/* Botón Bajar */}
      <button 
        className="rp-nav-btn rp-nav-btn--down" 
        onClick={() => handleScroll("down")}
        aria-label="Bajar"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9L12 15L18 9" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

    </div>
  );
}