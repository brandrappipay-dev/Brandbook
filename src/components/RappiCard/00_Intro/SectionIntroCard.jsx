import { useEffect, useRef, useState } from "react";
import "./sectionIntroCard.css"; 
import arrowWhite from "../../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

export default function SectionIntroCard({ title, label }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // 1. Dividimos el título en palabras para evitar cortes (Ej: "Elementos Visuales")
  const words = title.split(" ");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
        else setIsVisible(false);
      },
      { threshold: 0.3 }
    );

    const currentElement = sectionRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  // Contador para que la animación fluya entre palabras
  let letterCounter = 0;

  return (
    <section 
      className={`rp-intro-card ${isVisible ? "animate-trigger" : ""}`} 
      ref={sectionRef}
    >
      <div className="rp-intro-card__strip" />
      <img src={bgShadow} alt="" className="rp-intro-card__bg" />

      <div className="rp-intro-card__container">
        
        <div className="rp-intro-card__header">
          <div className="rp-intro-card__pill">
            <span>{label}</span>
          </div>
          <div className="rp-intro-card__arrow-circle">
            <img src={arrowWhite} alt="Arrow" />
          </div>
        </div>

        <h1 className="rp-intro-card__title">
          <span className="rp-intro-card__text-wrapper">
            {words.map((word, wordIndex) => (
              /* Envolvemos cada palabra en un span protector */
              <span key={wordIndex} className="rp-intro-card__word">
                {word.split("").map((letter) => {
                  letterCounter++;
                  return (
                    <span 
                      key={letterCounter} 
                      className="rp-intro-card__letter"
                      style={{ 
                        transitionDelay: `${letterCounter * 0.05}s`, 
                        animationDelay: `${letterCounter * 0.05}s` 
                      }}
                    >
                      {letter}
                    </span>
                  );
                })}
                {/* Espacio entre palabras */}
                {wordIndex !== words.length - 1 && <span className="rp-intro-card__space">&nbsp;</span>}
              </span>
            ))}
          </span>
        </h1>

      </div>
    </section>
  );
}