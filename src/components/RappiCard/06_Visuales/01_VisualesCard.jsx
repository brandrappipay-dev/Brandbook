import { useState } from "react"; // Importamos useState
import "./01_visualsCard.css";
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// IMÁGENES
import img1 from "../../../assets/imgs/RappiCard/Visual_1_Card.png"; 
import img2 from "../../../assets/imgs/RappiCard/Visual_2_Card.png"; 
import img3 from "../../../assets/imgs/RappiCard/Visual_3_Card.png"; 
import img4 from "../../../assets/imgs/RappiCard/Visual_4_Card.png"; 

export default function VisualsCard() {
    // Estado para controlar el puntito activo del carrusel
    const [activeIndex, setActiveIndex] = useState(0);

    // Array de imágenes para facilitar el mapeo en el carrusel
    const imagesList = [img1, img2, img3, img4];

    // Función para detectar qué slide se está viendo al hacer scroll
    const handleScroll = (e) => {
        const scrollLeft = e.target.scrollLeft;
        const width = e.target.clientWidth;
        // Calculamos el índice basado en la posición del scroll
        const index = Math.round(scrollLeft / width);
        setActiveIndex(index);
    };

    return (
        <section className="rc-vis-section" id="visuals-card">

            <div className="rc-vis-strip" />
            <img src={bgShadow} alt="" className="rc-vis-bg" />

            <div className="rc-vis-header">
                <div className="rc-vis-pill">03 Marca RappiCard</div>
                <img src={arrowWhite} alt="Arrow" className="rc-vis-arrow" />
            </div>

            <div className="rc-vis-container">
                <h2 className="rc-vis-title">Visuales</h2>

                {/* --- VISTA DESKTOP (Grid complejo) --- */}
                {/* La clase css .rc-vis-layout se oculta en mobile con display:none */}
                <div className="rc-vis-layout">
                    
                    {/* COLUMNA IZQUIERDA */}
                    <div className="rc-vis-col-left">
                        <img src={img1} alt="Mujer Vertical" />
                    </div>

                    {/* COLUMNA DERECHA */}
                    <div className="rc-vis-col-right">
                        <div className="rc-vis-row-top">
                            <img src={img2} alt="Hombre Horizontal" />
                        </div>
                        <div className="rc-vis-row-bot">
                            <img src={img3} alt="Tacos" className="rc-vis-img-auto" />
                            <img src={img4} alt="Datáfono" className="rc-vis-img-auto" />
                        </div>
                    </div>
                </div>

                {/* --- VISTA MOBILE (Carrusel) --- */}
                {/* Esta estructura solo aparece en pantallas <= 900px */}
                <div className="rc-vis-mobile-wrapper">
                    <div className="rc-vis-carousel" onScroll={handleScroll}>
                        {imagesList.map((img, index) => (
                            <div key={index} className="rc-vis-carousel-item">
                                <img src={img} alt={`Visual ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    {/* Indicadores (Dots) */}
                    <div className="rc-vis-dots">
                        {imagesList.map((_, index) => (
                            <div 
                                key={index} 
                                className={`rc-vis-dot ${index === activeIndex ? 'active' : ''}`}
                            />
                        ))}
                    </div>
                </div>

            </div>

            <div className="rc-vis-footer">
                <span>Brand Style Guide RappiPay</span>
                <span>03</span>
            </div>
        </section>
    );
}