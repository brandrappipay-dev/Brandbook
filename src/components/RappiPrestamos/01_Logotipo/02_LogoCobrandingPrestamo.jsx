import "./02_logoCobrandingPrestamo.css";

import cobrandingImg from "../../../assets/imgs/RappiPrestamos/LogoCobrandPrestamos.png"; 

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoCobrandingPrestamo() {
  return (
    <section className="rp-cobr-prestamo" id="logo-cobranding-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-cobr-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-cobr-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-cobr-prestamo__header">
        <div className="rp-cobr-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-cobr-prestamo__arrow-icon" />
      </div>

      <div className="rp-cobr-prestamo__container">
        
        {/* Título pequeño (Breadcrumb) */}
        <h4 className="rp-cobr-prestamo__section-title">Logotipo</h4>

        {/* Título Principal */}
        <h2 className="rp-cobr-prestamo__title">Cobranding</h2>

        {/* Descripción */}
        <div className="rp-cobr-prestamo__text-block">
            <p className="rp-cobr-prestamo__desc">
            Es muy común encontrar nuestro logo acompañado de otras marcas por la cercanía y alianzas
            constantes para poder darle a nuestros usuarios beneficios únicos.
            </p>
            <p className="rp-cobr-prestamo__desc">
            Por eso es importante respetar las distancias mínimas y la altura de ellas, en donde siempre
            nuestra marca será la más relevante del cobranding.
            </p>
        </div>

        {/* Imagen Diagrama */}
        <div className="rp-cobr-prestamo__image-wrapper">
          <img src={cobrandingImg} alt="Diagrama de Cobranding RappiPréstamo" />
        </div>

      </div>

      {/* Footer */}
      <div className="rp-cobr-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}