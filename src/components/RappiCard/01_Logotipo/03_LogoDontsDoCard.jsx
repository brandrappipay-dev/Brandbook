import "./03_logoCobrandingDosDontsCard.css";
// Imágenes
import cobrandDont from "../../../assets/imgs/RappiCard/Cobrand_Dont_Card.png";
import cobrandDo from "../../../assets/imgs/RappiCard/Cobrand_Do_Card.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoCobrandingDosDontsCard() {
  return (
    <section className="rp-cob-dd-card" id="logo-cobranding-dosdonts-card">
      
      {/* Franja lateral */}
      <div className="rp-cob-dd-card__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-cob-dd-card__bg" />

      {/* HEADER */}
      <div className="rp-cob-dd-card__header">
        <div className="rp-cob-dd-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-cob-dd-card__arrow-icon" />
      </div>

      <div className="rp-cob-dd-card__container">
        
        {/* Títulos */}
        <h2 className="rp-cob-dd-card__title">Cobranding</h2>
        <h3 className="rp-cob-dd-card__subtitle">Do’s y Don’ts</h3>

        {/* --- GRID DE COMPARACIÓN --- */}
        <div className="rp-cob-dd-card__grid">
          
          {/* COLUMNA IZQUIERDA (DON'T) */}
          <div className="rp-cob-dd-card__col">
            {/* CLASE ACTUALIZADA */}
            <span className="rp-badge-rc rp-badge-rc--dont">DON'T</span>
            
            <div className="rp-cob-dd-card__content-row">
                <div className="rp-cob-dd-card__img-box">
                    <img src={cobrandDont} alt="Uso incorrecto cobranding" />
                    <div className="rp-icon-indicator rp-icon-cross">✕</div>
                </div>
                
                <p className="rp-cob-dd-card__reason">
                    Siempre el cobrand arriba en la parte superior
                </p>
            </div>
          </div>

          {/* COLUMNA DERECHA (DO) */}
          <div className="rp-cob-dd-card__col">
            {/* CLASE ACTUALIZADA */}
            <span className="rp-badge-rc rp-badge-rc--do">DO</span>
            
            <div className="rp-cob-dd-card__content-row">
                <div className="rp-cob-dd-card__img-box">
                    <img src={cobrandDo} alt="Uso correcto cobranding" />
                    <div className="rp-icon-indicator rp-icon-check">✓</div>
                </div>
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-cob-dd-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}