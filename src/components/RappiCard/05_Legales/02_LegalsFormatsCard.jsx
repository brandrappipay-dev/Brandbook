import "./02_legalsFormatsCard.css";
// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LegalsFormatsCard() {
  return (
    <section className="rp-leg-fmt-card" id="legals-formats-card">
      
      {/* Franja lateral */}
      <div className="rp-leg-fmt-card__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-leg-fmt-card__bg" />

      {/* HEADER */}
      <div className="rp-leg-fmt-card__header">
        <div className="rp-leg-fmt-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-leg-fmt-card__arrow-icon" />
      </div>

      <div className="rp-leg-fmt-card__container">
        
        {/* Título Pequeño */}
        <h2 className="rp-leg-fmt-card__title">Legales</h2>

        <div className="rp-leg-fmt-card__grid">
          
          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rp-leg-fmt-card__left">
            
            <h3 className="rp-leg-fmt-card__subtitle">
              Aplicación en <br />
              distintos formatos
            </h3>

            <p className="rp-leg-fmt-card__desc">
              Para el uso correcto requerido por las entidades, los 
              sellos legales deben escalarse según los distintos 
              formatos aplicados en las comunicaciones.
            </p>

            <p className="rp-leg-fmt-card__desc">
              Es importante saber que para las aplicaciones 
              digitales la medida debe ser calculada en píxeles y 
              para imprenta, en centímetros. Esto varía de manera 
              porcentual según las dimensiones.
            </p>

            <p className="rp-leg-fmt-card__desc">
              El tamaño mínimo de cada sello legal es en referencia 
              al tamaño mínimo del "Vigilado SFC".
            </p>

          </div>

          {/* --- COLUMNA DERECHA --- */}
          <div className="rp-leg-fmt-card__right">
            
            <h4 className="rp-leg-fmt-card__right-title">Tamaño mínimo</h4>

            {/* BLOQUE 1: Imprenta (cm) */}
            <div className="rp-leg-fmt-card__block">
                <div className="rp-leg-fmt-card__row">
                    <div className="rp-leg-fmt-card__capsule rp-leg-fmt-card__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt-card__capsule rp-leg-fmt-card__capsule--short">
                        2,5 cm
                    </div>
                </div>
                <span className="rp-leg-fmt-card__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

            {/* BLOQUE 2: Digital (px) */}
            <div className="rp-leg-fmt-card__block">
                <div className="rp-leg-fmt-card__row">
                    <div className="rp-leg-fmt-card__capsule rp-leg-fmt-card__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt-card__capsule rp-leg-fmt-card__capsule--short">
                        40 px
                    </div>
                </div>
                <span className="rp-leg-fmt-card__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-leg-fmt-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}