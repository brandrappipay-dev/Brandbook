import "./02_logoCobrandingCard.css";
// Imagen de Cobranding (Blanco sobre negro)
import cobrandingImg from "../../../assets/imgs/RappiCard/Logo_Cobranding_Card.png";
// Assets generales (Flecha blanca para fondo oscuro)
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoCobrandingCard() {
  return (
    <section className="rp-cobr-card" id="logo-cobranding-card">
      
      {/* Franja lateral */}
      <div className="rp-cobr-card__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-cobr-card__bg" />

      {/* HEADER */}
      <div className="rp-cobr-card__header">
        <div className="rp-cobr-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-cobr-card__arrow-icon" />
      </div>

      <div className="rp-cobr-card__container">
        
        {/* Título pequeño */}
        <h4 className="rp-cobr-card__section-title">Logotipo</h4>

        {/* Título Principal */}
        <h2 className="rp-cobr-card__title">Cobranding</h2>

        {/* Descripción */}
        <p className="rp-cobr-card__desc">
          Es muy común encontrar nuestro logo acompañado de otras marcas por la cercanía y alianzas
          constantes para poder darle a nuestros usuarios beneficios únicos.
          <br /><br />
          Por eso es importante respetar las distancias mínimas y la altura de ellas, en donde siempre
          nuestra marca será la más relevante del cobranding.
        </p>

        {/* Imagen Diagrama */}
        <div className="rp-cobr-card__image-wrapper">
          <img src={cobrandingImg} alt="Diagrama de Cobranding RappiCard" />
        </div>

      </div>

      {/* Footer */}
      <div className="rp-cobr-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}