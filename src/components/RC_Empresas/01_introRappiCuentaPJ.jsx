import { useEffect, useRef, useState } from "react";
import "./01_introRappiCuentaPJ.css";
import arrowIcon from "../../assets/imgs/Flecha.svg";
import bgShadow from "../../assets/imgs/Fondo_Ventana.png";
// IMPORTA TU LOGO AQUÍ
import logoEmpresas from "../../assets/imgs/RC_Empresas/Logo_Empresas.png"; 

export default function IntroRCPJ() {
  const sectionRef = useRef(null);
  
  // ESTADOS: 0 = Idle, 1 = Gráfica (Graph), 2 = Logo
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let timer = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // 1. Inicia animación de GRÁFICA
          setStage(1);
          
          // 2. Espera 2.5 segundos y muestra el LOGO
          timer = setTimeout(() => {
            setStage(2);
          }, 2500);

        } else {
          // Reset si sale de pantalla (opcional)
          setStage(0);
          if (timer) clearTimeout(timer);
        }
      },
      { threshold: 0.4 }
    );

    const currentEl = sectionRef.current;
    if (currentEl) observer.observe(currentEl);

    return () => {
      if (currentEl) observer.unobserve(currentEl);
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Clase dinámica según el estado
  const getContainerClass = () => {
    if (stage === 1) return "rc-pj-intro stage-graph";
    if (stage === 2) return "rc-pj-intro stage-logo";
    return "rc-pj-intro";
  };

  return (
    <section className={getContainerClass()} ref={sectionRef}>

      <div className="rc-pj-intro__strip" />
      <img src={bgShadow} alt="" className="rc-pj-intro__bg" />

      {/* --- FASE 1: GRÁFICA --- */}
      {/* 5 Barras CSS puro */}
      <div className="rc-pj-graph-container">
          <div className="rc-pj-bar bar-1"></div>
          <div className="rc-pj-bar bar-2"></div>
          <div className="rc-pj-bar bar-3"></div>
          <div className="rc-pj-bar bar-4"></div>
          <div className="rc-pj-bar bar-5"></div>
      </div>

      {/* --- FASE 2: LOGO + HEADER --- */}
      <div className="rc-pj-intro__content">

        <div className="rc-pj-header">
          <div className="rc-pj-pill">
            04 Producto RappiCuenta Empresas
          </div>
          <div className="rc-pj-arrow">
            <img src={arrowIcon} alt="Arrow" />
          </div>
        </div>

        <div className="rc-pj-logo-container">
            <img src={logoEmpresas} alt="RappiCuenta Empresas" className="rc-pj-logo-img" />
        </div>

      </div>
    </section>
  );
}