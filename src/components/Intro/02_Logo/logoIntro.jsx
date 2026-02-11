import { useEffect, useRef, useState } from "react";
import "./logoIntro.css";
import arrowDiagonal from "../../../assets/imgs/Flecha.svg"; 

export default function LogoIntro() {
  const titleLetters = "Logotipo".split("");
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.3 }
    );

    // 1. Guardamos el elemento actual en una variable
    const currentElement = sectionRef.current;

    // 2. Usamos esa variable para observar
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      // 3. Usamos la MISMA variable para limpiar
      // Así React ya no se queja porque sabe exactamente qué limpiar
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return (
    <section 
      className={`rp-logo-intro ${isVisible ? "animate-trigger" : ""}`} 
      id="brand-logo"
      ref={sectionRef}
    >
      
      <div className="rp-logo-intro__strip" />

      <div className="rp-logo-intro__container">
        
        {/* Píldora más grande */}
        <div className="rp-logo-intro__pill">
          <span>01 Marca RappiPay</span>
          <div className="rp-logo-intro__pill-icon">
            <img src={arrowDiagonal} alt="Arrow" />
          </div>
        </div>

        <h1 className="rp-main-logo">
          <span className="rp-main-logo__text-wrapper">
            {titleLetters.map((letter, index) => (
              <span 
                key={index} 
                className="rp-main-logo__letter"
                // El delay sigue funcionando igual
                style={{ transitionDelay: `${index * 0.05}s`, animationDelay: `${index * 0.05}s` }}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>

      </div>

    </section>
  );
}