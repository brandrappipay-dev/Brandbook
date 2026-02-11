import { useEffect, useRef, useState } from "react";
import "./01_introRappiPrestamo.css";

// Assets
import arrowIcon from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import coinImage from "../../../assets/imgs/RappiPrestamos/moneda.png";

const Coin3D = ({ customClass }) => {
    const layers = 12; 
    return (
        <div className={`iprestamo-coin-wrapper ${customClass}`}>
            <div className="iprestamo-coin-inner">
                {[...Array(layers)].map((_, index) => (
                    <img
                        key={index}
                        src={coinImage}
                        alt=""
                        className="ip-coin-layer"
                        style={{ transform: `translateZ(${index * 1.5}px)` }}
                    />
                ))}
            </div>
        </div>
    );
};

export default function IntroRappiPrestamo() {
    const pillText = "05 Producto RappiPréstamo";
    const title = "RappiPréstamo";
    const titleLetters = title.split("");

    const sectionRef = useRef(null);
    const [isActive, setIsActive] = useState(false);
    const [resetKey, setResetKey] = useState(0);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsActive(true);
                    setResetKey(prev => prev + 1); // Solo aumentamos el contador de contenido
                } else {
                    setIsActive(false);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section 
            className={`iprestamo-section ${isActive ? "iprestamo-active" : ""}`} 
            ref={sectionRef}
        >
            {/* El div con la key envuelve TODO lo que debe animarse */}
            <div key={resetKey} style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignitems: 'center' }}>
                
                <div className="iprestamo-strip" />
                <img src={bgShadow} alt="Sombra Fondo" className="iprestamo-bg-shadow" />

                <div className="iprestamo-rain-wrapper">
                    <Coin3D customClass="ip-c1" />
                    <Coin3D customClass="ip-c2" />
                    <Coin3D customClass="ip-c3" />
                    <Coin3D customClass="ip-c4" />
                    <Coin3D customClass="ip-c5" />
                    <Coin3D customClass="ip-c6" />
                    <Coin3D customClass="ip-c7" />
                </div>

                <div className="iprestamo-content-box">
                    <div className="iprestamo-header-row">
                        <div className="iprestamo-badge">{pillText}</div>
                        <div className="iprestamo-icon-arrow">
                            <img src={arrowIcon} alt="Arrow" />
                        </div>
                    </div>

                    <h1 className="iprestamo-main-title">
                        {titleLetters.map((letter, index) => (
                            <span
                                key={index}
                                className="iprestamo-char"
                                style={{
                                    transitionDelay: `${index * 0.04}s`,
                                    animationDelay: `${index * 0.04}s`
                                }}
                            >
                                {letter}
                            </span>
                        ))}
                    </h1>
                </div>
            </div>
        </section>
    );
}