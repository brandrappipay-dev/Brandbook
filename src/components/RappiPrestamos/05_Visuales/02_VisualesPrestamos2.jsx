import "./02_visualesPrestamoAliados.css";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";


import img1 from "../../../assets/imgs/RappiPrestamos/Visuales_Prestamos_3.png"; 
import img2 from "../../../assets/imgs/RappiPrestamos/Visuales_Prestamos_4.png"; 

export default function VisualesPrestamoAliados2() {
  return (
    <section className="rp-vis-aliados" id="visuales-prestamo-aliados">
      
      {/* Franja lateral */}
      <div className="rp-vis-aliados__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-vis-aliados__bg" />

      {/* HEADER */}
      <div className="rp-vis-aliados__header">
        <div className="rp-vis-aliados__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-vis-aliados__arrow-icon" />
      </div>

      <div className="rp-vis-aliados__container">
        
        {/* Título Principal */}
        <h2 className="rp-vis-aliados__title">Elementos visuales</h2>

        {/* Subtítulo Específico */}
        <p className="rp-vis-aliados__subtitle">
            Shooting <span className="highlight-coral">RappiPréstamo Aliados</span>
        </p>

        {/* Contenedor de las Imágenes */}
        <div className="rp-vis-aliados__grid">
            <div className="rp-vis-aliados__item">
                <img src={img1} alt="Aliada RappiPréstamo" />
            </div>
            <div className="rp-vis-aliados__item">
                <img src={img2} alt="Aliado RappiPréstamo" />
            </div>
        </div>

      </div>

      {/* Footer */}
      <div className="rp-vis-aliados__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}