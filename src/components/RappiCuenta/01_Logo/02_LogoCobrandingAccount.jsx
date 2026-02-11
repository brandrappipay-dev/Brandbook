import "./02_logoCobrandingAccount.css";
// Imagen específica de RappiCuenta
import cobrandingImg from "../../../assets/imgs/RappiCuenta/Logo_Cobranding_RC.png";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoCobrandingAccount() {
  return (
    <section className="rp-cobr-acc" id="logo-cobranding-account">
      
      {/* Franja lateral */}
      <div className="rp-cobr-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-cobr-acc__bg" />

      {/* HEADER: Píldora + Flecha */}
      <div className="rp-cobr-acc__header">
        <div className="rp-cobr-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-cobr-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-cobr-acc__container">
        
        {/* Título pequeño */}
        <h4 className="rp-cobr-acc__section-title">Logotipo</h4>

        {/* Título Principal */}
        <h2 className="rp-cobr-acc__title">Cobranding</h2>

        {/* Descripción */}
        <p className="rp-cobr-acc__desc">
          Es muy común encontrar nuestro logo acompañado de otras marcas por la cercanía y alianzas
          constantes para poder darle a nuestros usuarios beneficios únicos.
          <br /><br />
          Por eso es importante respetar las distancias mínimas y la altura de ellas, en donde siempre
          nuestra marca será la más relevante del cobranding.
        </p>

        {/* Imagen Diagrama */}
        <div className="rp-cobr-acc__image-wrapper">
          <img src={cobrandingImg} alt="Diagrama de Cobranding" />
        </div>

      </div>

      {/* Footer */}
      <div className="rp-cobr-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}