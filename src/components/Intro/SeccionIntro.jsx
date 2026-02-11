import { useEffect, useRef, useState } from "react";
import "./sectionIntro.css"; 
import arrowDiagonal from "../../assets/imgs/Flecha.svg"; 

export default function SectionIntro({ title, label }) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Dividimos el título en palabras para evitar cortes raros en móvil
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

  let letterIndex = 0;

  return (
    <section 
      className={`rp-section-intro ${isVisible ? "animate-trigger" : ""}`} 
      ref={sectionRef}
    >
      <div className="rp-section-intro__strip" />

      <div className="rp-section-intro__container">
        <div className="rp-intro-header">
          <div className="rp-intro-pill">
            <span>{label}</span>
          </div>
          <div className="rp-intro-arrow-circle">
            <img src={arrowDiagonal} alt="Arrow" />
          </div>
        </div>

        <h1 className="rp-intro-title">
          <span className="rp-intro-text-wrapper">
            {words.map((word, wIdx) => (
              <span key={wIdx} className="rp-intro-word">
                {word.split("").map((letter, lIdx) => {
                  letterIndex++;
                  return (
                    <span 
                      key={lIdx} 
                      className="rp-intro-letter"
                      style={{ 
                        transitionDelay: `${letterIndex * 0.05}s`, 
                        animationDelay: `${letterIndex * 0.05}s` 
                      }}
                    >
                      {letter}
                    </span>
                  );
                })}
                {/* Espacio entre palabras */}
                {wIdx < words.length - 1 && <span className="rp-intro-letter">&nbsp;</span>}
              </span>
            ))}
          </span>
        </h1>
      </div>
    </section>
  );
}