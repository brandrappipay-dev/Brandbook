import "./visualLegalesFormats.css"; 
import arrowIcon from "../../../assets/imgs/Flecha.svg"; 

export default function VisualLegalesFormats() {
  return (
    <section className="rp-leg-fmt">
      {/* Globales */}
      <div className="rp-leg-fmt__strip" />
      
      {/* Header */}
      <div className="rp-leg-fmt__header">
        <div className="rp-leg-fmt__pill-header">01 Marca RappiPay</div>
        <div className="rp-leg-fmt__arrow-circle">
          <img src={arrowIcon} alt="Arrow" />
        </div>
      </div>

      <div className="rp-leg-fmt__container">
        
        <h2 className="rp-leg-fmt__title">Legales</h2>

        <div className="rp-leg-fmt__grid">
          
          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rp-leg-fmt__left">
            
            <h3 className="rp-leg-fmt__subtitle">
              Aplicación en <br />
              distintos formatos
            </h3>

            <p className="rp-leg-fmt__desc">
              Para el uso correcto requerido por las entidades, los 
              sellos legales deben escalarse según los distintos 
              formatos aplicados en las comunicaciones.
            </p>

            <p className="rp-leg-fmt__desc">
              Es importante saber que para las aplicaciones 
              digitales la medida debe ser calculada en píxeles y 
              para imprenta, en centímetros. Esto varía de manera 
              porcentual según las dimensiones.
            </p>

            <p className="rp-leg-fmt__desc">
              El tamaño mínimo de cada sello legal es en referencia 
              al tamaño mínimo del "Vigilado SFC".
            </p>

          </div>

          {/* --- COLUMNA DERECHA --- */}
          <div className="rp-leg-fmt__right">
            
            <h4 className="rp-leg-fmt__right-title">Tamaño mínimo</h4>

            {/* BLOQUE 1: Imprenta (cm) */}
            <div className="rp-leg-fmt__block">
                <div className="rp-leg-fmt__row">
                    <div className="rp-leg-fmt__capsule rp-leg-fmt__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt__capsule rp-leg-fmt__capsule--short">
                        2,5 cm
                    </div>
                </div>
                <span className="rp-leg-fmt__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

            {/* BLOQUE 2: Digital (px) */}
            <div className="rp-leg-fmt__block">
                <div className="rp-leg-fmt__row">
                    <div className="rp-leg-fmt__capsule rp-leg-fmt__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt__capsule rp-leg-fmt__capsule--short">
                        40 px
                    </div>
                </div>
                <span className="rp-leg-fmt__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

          </div>

        </div>

      </div>

      <div className="rp-leg-fmt__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}