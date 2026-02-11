import { useEffect, useRef, useState } from "react";
import "./00_sectionIntroPrestamo.css";

// Assets
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function SectionIntroPrestamo({ title, label = "05 Producto RappiPréstamo" }) {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    // Dividimos el título en palabras
    const words = title.split(" ");

    // Contador global para el delay escalonado de las letras
    let letterCounter = 0;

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
            if (currentElement) observer.unobserve(currentElement);
        };
    }, []);

    return (
        <section
            className={`rp-intro-prestamo-title ${isVisible ? "animate-trigger" : ""}`}
            ref={sectionRef}
        >
            {/* Franja y Fondo */}
            <div className="rp-intro-prestamo-title__strip" />
            <img src={bgShadow} alt="" className="rp-intro-prestamo-title__bg" />

            <div className="rp-intro-prestamo-title__container">

                {/* Header con Píldora y Flecha */}
                <div className="rp-intro-prestamo-title__header">
                    <div className="rp-intro-prestamo-title__pill">
                        <span>{label}</span>
                    </div>
                    <div className="rp-intro-prestamo-title__arrow-circle">
                        <img src={arrowWhite} alt="Arrow" />
                    </div>
                </div>

                {/* Título animado letra por letra */}
                <h1 className="rp-intro-prestamo-title__text">
                    <span className="rp-intro-prestamo-title__wrapper">
                        {words.map((word, wordIndex) => (
                            <span key={wordIndex} className="rp-intro-prestamo-title__word">
                                {word.split("").map((letter) => {
                                    letterCounter++;
                                    return (
                                        <span
                                            key={letterCounter}
                                            className="rp-intro-prestamo-title__letter"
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
                                {wordIndex !== words.length - 1 && <span>&nbsp;</span>}
                            </span>
                        ))}
                    </span>
                </h1>

            </div>
        </section>
    );
}