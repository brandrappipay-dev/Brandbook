import { useEffect, useRef, useState } from "react";
import "./visualSingleApp.css"; 
import collageFinalImg from "../../../assets/imgs/MarcaRappiPay/Ilustracion_4.png"; // Revisa la ruta de tu imagen

export default function VisualSingleApp() {
  // 1. Estados y Referencias para la animación
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // 2. El Observer (Detector de visibilidad)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Cuando entra en pantalla (threshold 0.3 = 30% visible)
        if (entry.isIntersecting) setIsVisible(true);
        else setIsVisible(false); // Opcional: quita esto si quieres que solo se anime una vez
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

  return (
    <section 
      // 3. Agregamos la clase 'animate-trigger' condicionalmente
      className={`rp-single ${isVisible ? "animate-trigger" : ""}`} 
      ref={sectionRef}
    >
      {/* Globales */}
      <div className="rp-single__strip" />
      <div className="rp-single__tag">01 Marca RappiPay</div>

      <div className="rp-single__container">
        <div className="rp-single__grid">
          
          {/* --- COLUMNA IZQUIERDA (IMAGEN) --- */}
          <div className="rp-single__left">
            <img 
              src={collageFinalImg} 
              className="rp-single__img" 
              alt="Collage de ilustraciones RappiPay" 
            />
          </div>

          {/* --- COLUMNA DERECHA (TEXTO) --- */}
          <div className="rp-single__right">
            
            {/* Píldora de Marca */}
            <div className="rp-single__brand-pill">
              RappiPay
            </div>

            {/* Título Gigante con Animación Escalonada */}
            <h1 className="rp-single__title">
              
              {/* LÍNEA 1 */}
              <div className="rp-single__arrow-line rp-title-line line-1">
                <span>Una</span>
                <svg 
                  className="rp-single__arrow-icon" 
                  viewBox="0 0 54 54" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M12 12 L42 42 M42 42 L18 42 M42 42 L42 18" 
                    stroke="white" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              
              {/* LÍNEA 2 */}
              <span className="rp-title-line line-2">sola app.</span>
              
              {/* LÍNEA 3 */}
              <span className="rp-title-line line-3">Toda tu vida</span>

              {/* LÍNEA 4 */}
              <span className="rp-title-line line-4">financiera.</span>

            </h1>

          </div>

        </div>
      </div>

      <div className="rp-single__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}