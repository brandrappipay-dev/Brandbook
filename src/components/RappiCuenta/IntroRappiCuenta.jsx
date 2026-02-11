import { useEffect, useRef, useState } from "react";
import "./introRappiCuenta.css"; 
import arrowIcon from "../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../assets/imgs/Fondo_Ventana.png"; 
import cardImage from "../../assets/imgs/RappiCuenta/tarjetaRap.png"; 

export default function IntroRappiCuenta() {
  const title = "RappiCuenta";
  const titleLetters = title.split("");
  
  const sectionRef = useRef(null);
  
  // ESTADOS: 0 = Idle, 1 = Show Cards, 2 = Show Title
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let timer = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // AL ENTRAR:
          setStage(1);
          
          // CAMBIO: Reducimos el tiempo de espera a 2.5 segundos (antes 4000)
          timer = setTimeout(() => {
            setStage(2);
          }, 2500); 

        } else {
          // AL SALIR:
          setStage(0);
          if (timer) clearTimeout(timer);
        }
      },
      { threshold: 0.4 } 
    );

    const currentElement = sectionRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) observer.unobserve(currentElement);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const getContainerClass = () => {
    if (stage === 1) return "rp-cuenta-intro stage-cards";
    if (stage === 2) return "rp-cuenta-intro stage-title";
    return "rp-cuenta-intro";
  };

  return (
    <section className={getContainerClass()} ref={sectionRef}>
      
      {/* Globales */}
      <div className="rp-cuenta-intro__strip" />
      <img src={bgShadow} alt="Sombra Fondo" className="rp-cuenta-intro__bg" />

      {/* --- FASE 1: TARJETAS 3D --- */}
      <div className="rp-cards-container">
        <img src={cardImage} alt="Card" className="rp-floating-card card-v1" />
        <img src={cardImage} alt="Card" className="rp-floating-card card-v2" />
        <img src={cardImage} alt="Card" className="rp-floating-card card-v3" />
        <img src={cardImage} alt="Card" className="rp-floating-card card-v4" />
        <img src={cardImage} alt="Card" className="rp-floating-card card-v5" />
      </div>

      {/* --- FASE 2: TÍTULO Y HEADER --- */}
      <div className="rp-cuenta-intro__content">
        
        {/* Header */}
        <div className="rp-cuenta-header">
          <div className="rp-cuenta-pill">
            02 Producto RappiCuenta
          </div>
          <div className="rp-cuenta-arrow">
            <img src={arrowIcon} alt="Arrow" />
          </div>
        </div>

        {/* Título Animado */}
        <h1 className="rp-cuenta-title">
          {titleLetters.map((letter, index) => (
            <span 
              key={index} 
              className="rp-cuenta-letter"
              style={{ 
                transitionDelay: `${index * 0.05}s`, 
                animationDelay: `${index * 0.05}s` 
              }}
            >
              {letter}
            </span>
          ))}
        </h1>

      </div>
    </section>
  );
}