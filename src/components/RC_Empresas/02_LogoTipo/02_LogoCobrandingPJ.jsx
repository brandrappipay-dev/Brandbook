import "./02_logoCobrandingPJ.css";
import cobrandingImg from "../../../assets/imgs/RC_Empresas/Logo_PJ_Cobrand.png"; 

// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoCobrandingPJ() {
  return (
    <section className="rc-pj-cobr" id="pj-logo-cobranding">
      
      {/* Franja lateral */}
      <div className="rc-pj-cobr__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-cobr__bg" />

      {/* HEADER: Píldora + Flecha */}
      <div className="rc-pj-cobr__header">
        <div className="rc-pj-cobr__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-cobr__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-cobr__container">
        
        {/* Título pequeño */}
        <h4 className="rc-pj-cobr__section-title">Logotipo</h4>

        {/* Título Principal */}
        <h2 className="rc-pj-cobr__title">Cobranding</h2>

        {/* Descripción */}
        <p className="rc-pj-cobr__desc">
          Es muy común encontrar nuestro logo acompañado de otras marcas por la cercanía y alianzas
          constantes para poder darle a nuestros usuarios beneficios únicos.
          <br /><br />
          Por eso es importante respetar las distancias mínimas y la altura de ellas, en donde siempre
          nuestra marca será la más relevante del cobranding.
        </p>

        {/* Imagen Diagrama */}
        <div className="rc-pj-cobr__image-wrapper">
          <img src={cobrandingImg} alt="Diagrama de Cobranding Empresas" />
        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-cobr__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}