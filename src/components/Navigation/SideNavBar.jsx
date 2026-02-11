import { useState } from "react";
import "./sideNavBar.css";
import { sectionsData } from "../../assets/data/sectionsData.js";

export default function SideNav({ isOpen, toggleMenu }) {
  // Estado para saber cuál sección está abierta
  const [expandedSection, setExpandedSection] = useState("brand");

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      toggleMenu(); // Cierra el menú al navegar
    }
  };

  const goToHome = () => {
    const introSection = document.getElementById("brand-intro-top");
    if (introSection) {
      introSection.scrollIntoView({ behavior: "smooth" });
      toggleMenu();
    }
  };

  // 1. Función para SOLO ABRIR/CERRAR (Flecha)
  const handleToggleOnly = (e, sectionId) => {
    e.stopPropagation(); // Evita que se active el click del padre si lo hubiera
    // Si ya está abierto, lo cierro (null). Si no, lo abro.
    setExpandedSection(prev => prev === sectionId ? null : sectionId);
  };

  // 2. Función para NAVEGAR (Texto)
  const handleNavigate = (section) => {
    // Al dar click en el texto, aseguramos que se expanda
    setExpandedSection(section.id);
    // Y hacemos scroll al primer elemento
    if (section.items.length > 0) {
      scrollToSection(section.items[0].id);
    }
  };

  return (
    <nav className={`rp-sidenav ${isOpen ? "rp-sidenav--visible" : ""}`}>
      <button className="rp-sidenav__close-btn" onClick={toggleMenu}>✕</button>

      <div className="rp-sidenav__content">
        <button className="rp-sidenav__header-btn" onClick={goToHome}>
          RappiPay
        </button>

        <ul className="rp-sidenav__list">
          {sectionsData.map((section) => (
            <li key={section.id} className="rp-sidenav__item">
              
              {/* CAMBIO: Contenedor DIV en vez de BUTTON */}
              <div className={`rp-sidenav__row ${expandedSection === section.id ? "active" : ""}`}>
                
                {/* A. TEXTO: Navega y abre */}
                <span 
                  className="rp-sidenav__text"
                  onClick={() => handleNavigate(section)}
                >
                  {section.title}
                </span>

                {/* B. FLECHA: Solo abre/cierra (Toggle independiente) */}
                <button 
                  className="rp-sidenav__arrow-btn"
                  onClick={(e) => handleToggleOnly(e, section.id)}
                >
                  <span className="rp-arrow">▼</span>
                </button>

              </div>

              {/* Submenú */}
              <div
                className={`rp-sidenav__submenu ${
                  expandedSection === section.id ? "open" : ""
                }`}
              >
                {section.items.map((subItem) => (
                  <button
                    key={subItem.id}
                    className="rp-sidenav__btn-sub"
                    onClick={() => scrollToSection(subItem.id)}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}