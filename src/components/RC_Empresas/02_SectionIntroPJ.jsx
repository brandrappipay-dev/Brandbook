import { useEffect, useRef, useState } from "react";
import "./02_sectionIntroPJ.css"; 
import arrowBlack from "../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../assets/imgs/Fondo_Ventana.png"; 

export default function SectionIntroPJ({ title, label = "04 Producto RappiCuenta Empresas" }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Dividimos el título en palabras para proteger saltos de línea raros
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

  // Contador para que la animación de las letras sea fluida entre palabras
  let letterCounter = 0;

  return (
    <section 
      className={`rc-pj-sect-intro ${isVisible ? "animate-trigger" : ""}`} 
      ref={sectionRef}
    >
      {/* Globales */}
      <div className="rc-pj-sect__strip" />
      <img src={bgShadow} alt="" className="rc-pj-sect__bg" />

      <div className="rc-pj-sect__container">
        
        {/* Header (Pill + Arrow) */}
        <div className="rc-pj-sect__header">
          <div className="rc-pj-sect__pill">
            {label}
          </div>
          <div className="rc-pj-sect__arrow-circle">
            <img src={arrowBlack} alt="Arrow" />
          </div>
        </div>

        {/* Título Animado */}
        <h1 className="rc-pj-sect__title">
          <span className="rc-pj-sect__text-wrapper">
            {words.map((word, wordIndex) => (
              /* Envolvemos cada palabra en un span protector */
              <span key={wordIndex} className="rc-pj-sect__word">
                {word.split("").map((letter) => {
                  letterCounter++;
                  return (
                    <span 
                      key={letterCounter} 
                      className="rc-pj-sect__letter"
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
                {wordIndex !== words.length - 1 && <span className="rc-pj-sect__space">&nbsp;</span>}
              </span>
            ))}
          </span>
        </h1>

      </div>
    </section>
  );
}