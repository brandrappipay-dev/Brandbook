import "./logoCobranding.css";
import cobrandingImg from "../../../assets/imgs/MarcaRappiPay/Logo_Cobranding.png";

export default function LogoCobranding() {
  return (
    <section className="rp-cobranding" id="logo-cobranding">
      {/* Globales */}
      <div className="rp-cobranding__strip" />
      <div className="rp-cobranding__tag">01 Marca RappiPay</div>

      <div className="rp-cobranding__container">
        
        {/* Título pequeño sección */}
        <h4 className="rp-cobranding__section-title">Logotipo</h4>

        {/* Título Principal */}
        <h2 className="rp-cobranding__title">Cobranding</h2>

        {/* Descripción */}
        <p className="rp-cobranding__desc">
          Es muy común encontrar nuestro logo acompañado de otras marcas por la cercanía y alianzas
          constantes para poder darle a nuestros usuarios beneficios únicos.
          <br /><br />
          Por eso es importante respetar las distancias mínimas y la altura de ellas, en donde siempre
          nuestra marca será la más relevante del cobranding.
        </p>

        {/* Imagen del Diagrama */}
        <div className="rp-cobranding__image-wrapper">
          <img src={cobrandingImg} alt="Diagrama de Cobranding" />
        </div>

      </div>

      {/* Footer */}
      <div className="rp-cobranding__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}