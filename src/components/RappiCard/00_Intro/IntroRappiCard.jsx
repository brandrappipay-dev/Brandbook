import { useEffect, useRef, useState } from "react";
// Importamos el nuevo CSS oscuro
import "./introRappiCard.css"; 

// Assets generales
import arrowIcon from "../../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

// IMAGEN DE LA RAPPICARD (Asegúrate de tener esta imagen)
import cardImageBlack from "../../../assets/imgs/RappiCard/RappiCard_Tarjeta.png"; 

export default function IntroRappiCard() {
  const title = "RappiCard";
  const titleLetters = title.split("");
  
  const sectionRef = useRef(null);
  
  // ESTADOS: 0 = Idle, 1 = Show Cards (Fan animation), 2 = Show Title
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let timer = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // AL ENTRAR:
          setStage(1); // Dispara animación de tarjetas
          
          // A los 2 segundos, entra el título
          timer = setTimeout(() => {
            setStage(2);
          }, 2000); 

        } else {
          // AL SALIR: Reinicia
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
    if (stage === 1) return "rp-card-intro stage-cards";
    if (stage === 2) return "rp-card-intro stage-title";
    return "rp-card-intro";
  };

  return (
    <section className={getContainerClass()} ref={sectionRef}>
      
      {/* Globales */}
      <div className="rp-card-intro__strip" />
      {/* Fondo Sombra (se verá sutil sobre el oscuro) */}
      <img src={bgShadow} alt="Sombra Fondo" className="rp-card-intro__bg" />

      {/* --- FASE 1: ANIMACIÓN "FAN OUT" (Abanico) --- */}
      <div className="rp-fan-container">
        {/* Usamos 5 tarjetas para un abanico simétrico */}
        {/* Centro */}
        <img src={cardImageBlack} alt="" className="rp-fan-card card-c" />
        {/* Izquierda inmediata */}
        <img src={cardImageBlack} alt="" className="rp-fan-card card-l1" />
        {/* Derecha inmediata */}
        <img src={cardImageBlack} alt="" className="rp-fan-card card-r1" />
        {/* Izquierda exterior */}
        <img src={cardImageBlack} alt="" className="rp-fan-card card-l2" />
        {/* Derecha exterior */}
        <img src={cardImageBlack} alt="" className="rp-fan-card card-r2" />
      </div>

      {/* --- FASE 2: TÍTULO Y HEADER --- */}
      <div className="rp-card-intro__content">
        
        {/* Header (Píldora + Flecha Invertida) */}
        <div className="rp-card-header">
          <div className="rp-card-pill">
            03 Producto RappiCard
          </div>
          <div className="rp-card-arrow">
            {/* No invertimos el color aquí porque el fondo es oscuro, la flecha blanca se ve bien */}
            <img src={arrowIcon} alt="Arrow" />
          </div>
        </div>

        {/* Título Animado (Blanco) */}
        <h1 className="rp-card-title">
          {titleLetters.map((letter, index) => (
            <span 
              key={index} 
              className="rp-card-letter"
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