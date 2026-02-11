// src/pages/BrandBook.jsx
import { useState } from "react";

// Navegación y Portada
import BrandIntro from "../components/Intro/BrandIntro.jsx";
import SideNav from "../components/Navigation/SideNavBar.jsx";
import ScrollNav from "../components/Navigation/scrollNav.jsx";

// --- SECCIONES PRINCIPALES ---
import SectionMarcaRappiPay from "./SectionMarcaRappiPay.jsx";
import SectionRappiCuenta from "./SectionRappiCuenta.jsx";
import SectionRappiCard from "./SectionRappiCard.jsx";
import SectionRappiCuentaPJ from "./SectionRappiCuentaPJ.jsx";
import SectionRappiPrestamos from "./SectionRappiPrestamos.jsx"

export default function BrandBook() {
  const [isLocked, setIsLocked] = useState(true);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleStart = () => {
    setIsLocked(false);
    setIsNavOpen(true);
    setTimeout(() => {
      const nextSection = document.getElementById("brand-identity");
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const toggleMenu = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <div
      className="snap-container"
      style={{
        overflowY: isLocked ? 'hidden' : 'auto',
        scrollSnapType: isLocked ? 'none' : 'y mandatory'
      }}
    >
      <SideNav isOpen={isNavOpen} toggleMenu={toggleMenu} />

      <button
        className={`rp-menu-toggle ${!isLocked && !isNavOpen ? "visible" : ""}`}
        onClick={toggleMenu}
        aria-label="Abrir menú"
      >
        ☰
      </button>

      {/* 1. PORTADA GLOBAL */}
      <div className="snap-section">
        <BrandIntro onStart={handleStart} />
      </div>

      {/* ==================================================
          BLOQUE 01: MARCA RAPPIPAY 
         ================================================== */}
      <SectionMarcaRappiPay />


      {/* ==================================================
          BLOQUE 02: RAPPICUENTA 
         ================================================== */}
      <SectionRappiCuenta />


      {/* ==================================================
          BLOQUE 03: RAPPICARD 
         ================================================== */}
      <SectionRappiCard />

      {/* ==================================================
          BLOQUE 04: RAPPICUENTA Empresas
         ================================================== */}
      <SectionRappiCuentaPJ />

      {/* ==================================================
          BLOQUE 05: RappiPrestamos
         ================================================== */}
      <SectionRappiPrestamos />


      <div className="snap-section">
        <BrandIntro
          showCta={false}
        />
      </div>

      {/* Navegación lateral (Puntos) */}
      {!isLocked && <ScrollNav />}

    </div>
  );
}