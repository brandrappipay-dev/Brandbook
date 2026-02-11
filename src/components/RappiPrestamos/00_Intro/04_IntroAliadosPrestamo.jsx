import { useEffect, useRef, useState } from "react";
import "./04_introAliadosPrestamo.css";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function IntroAliadosPrestamo() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Texto a animar
  const titleText = "RappiPréstamo";
  const titleLetters = titleText.split("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // SI entra en pantalla -> Activar (true)
        if (entry.isIntersecting) {
          setIsVisible(true);
        } 
        // SI sale de pantalla -> Desactivar (false) para reiniciar
        else {
          setIsVisible(false);
        }
      },
      { threshold: 0.3 } // Se activa cuando el 30% del componente es visible
    );

    const currentElement = sectionRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, []);

  return (
    <section 
      className={`rp-intro-aliados ${isVisible ? "animate-aliados" : ""}`} 
      ref={sectionRef}
      id="intro-aliados-prestamo"
    >
      
      {/* Franja lateral */}
      <div className="rp-intro-aliados__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-intro-aliados__bg" />

      <div className="rp-intro-aliados__container">
        
        {/* 1. HEADER (Centrado encima del logo) */}
        <div className="rp-intro-aliados__header-center">
            <div className="rp-intro-aliados__pill">
                05 Producto RappiPréstamo
            </div>
            <div className="rp-intro-aliados__arrow-circle">
                <img src={arrowWhite} alt="Arrow" />
            </div>
        </div>

        {/* 2. BLOQUE DE LOGO */}
        <div className="rp-intro-aliados__logo-block">
            
            {/* Título Principal ANIMADO LETRA POR LETRA */}
            <h1 className="rp-intro-aliados__title">
              {titleLetters.map((letter, index) => (
                <span 
                  key={index} 
                  className="aliados-char"
                  style={{ 
                    transitionDelay: `${index * 0.04}s`, 
                    animationDelay: `${index * 0.04}s` 
                  }}
                >
                  {letter}
                </span>
              ))}
            </h1>

            {/* Subtítulo ALIADOS (Se anima en bloque) */}
            <h2 className="rp-intro-aliados__subtitle">
                ALIADOS
            </h2>
        </div>

      </div>
    </section>
  );
}