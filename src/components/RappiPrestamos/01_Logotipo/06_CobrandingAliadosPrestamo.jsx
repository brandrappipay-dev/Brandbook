import "./06_cobrandingAliadosPrestamo.css";

// IMAGEN DEL DIAGRAMA ALIADOS (Asegúrate de tenerla)
import cobrandingAliadosImg from "../../../assets/imgs/RappiPrestamos/Cobrand_Aliados.png"; 

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function CobrandingAliadosPrestamo() {
  return (
    <section className="rp-cobr-aliados" id="cobranding-aliados-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-cobr-aliados__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-cobr-aliados__bg" />

      {/* HEADER */}
      <div className="rp-cobr-aliados__header">
        <div className="rp-cobr-aliados__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-cobr-aliados__arrow-icon" />
      </div>

      <div className="rp-cobr-aliados__container">
        
        {/* Título pequeño (Breadcrumb) */}
        <h4 className="rp-cobr-aliados__section-title">Logotipo</h4>

        {/* Título Principal */}
        <h2 className="rp-cobr-aliados__title">Cobranding</h2>

        {/* Descripción */}
        <div className="rp-cobr-aliados__text-block">
            <p className="rp-cobr-aliados__desc">
            Es muy común encontrar nuestro logo acompañado de otras marcas por la cercanía y alianzas
            constantes para poder darle a nuestros usuarios beneficios únicos.
            </p>
            <p className="rp-cobr-aliados__desc">
            Por eso es importante respetar las distancias mínimas y la altura de ellas, en donde siempre
            nuestra marca será la más relevante del cobranding.
            </p>
        </div>

        {/* Imagen Diagrama */}
        <div className="rp-cobr-aliados__image-wrapper">
          <img src={cobrandingAliadosImg} alt="Diagrama de Cobranding RappiPréstamo Aliados" />
        </div>

      </div>

      {/* Footer */}
      <div className="rp-cobr-aliados__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}