import { useEffect, useRef, useState } from "react";
import "./sectionIntroLight.css"; 
import arrowBlack from "../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../assets/imgs/Fondo_Ventana.png"; 

export default function SectionIntroLight({ title, label }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // 1. Dividimos el título en palabras para proteger "Rappicuenta" o "Visuales"
  const words = title.split(" ");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
        else setIsVisible(false);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Contador para que la animación de las letras sea continua entre palabras
  let letterCounter = 0;

  return (
    <section 
      className={`rp-intro-light ${isVisible ? "animate-trigger" : ""}`} 
      ref={sectionRef}
    >
      <div className="rp-intro-light__strip" />
      <img src={bgShadow} alt="" className="rp-intro-light__bg" />

      <div className="rp-intro-light__container">
        
        <div className="rp-intro-light__header">
          <div className="rp-intro-light__pill">
            <span>{label}</span>
          </div>
          <div className="rp-intro-light__arrow-circle">
            <img src={arrowBlack} alt="Arrow" />
          </div>
        </div>

        <h1 className="rp-intro-light__title">
          <span className="rp-intro-light__text-wrapper">
            {words.map((word, wordIndex) => (
              /* Envolvemos cada palabra en un span protector */
              <span key={wordIndex} className="rp-intro-light__word">
                {word.split("").map((letter) => {
                  letterCounter++;
                  return (
                    <span 
                      key={letterCounter} 
                      className="rp-intro-light__letter"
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
                {wordIndex !== words.length - 1 && <span className="rp-intro-light__space">&nbsp;</span>}
              </span>
            ))}
          </span>
        </h1>

      </div>
    </section>
  );
}