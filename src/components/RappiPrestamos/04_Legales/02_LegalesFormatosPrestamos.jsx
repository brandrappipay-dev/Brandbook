import "./02_legalsFormatsPrestamo.css";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LegalsFormatsPrestamo() {
  return (
    <section className="rp-leg-fmt-prestamo" id="legals-formats-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-leg-fmt-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-leg-fmt-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-leg-fmt-prestamo__header">
        <div className="rp-leg-fmt-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-leg-fmt-prestamo__arrow-icon" />
      </div>

      <div className="rp-leg-fmt-prestamo__container">
        
        {/* Título Pequeño */}
        <h2 className="rp-leg-fmt-prestamo__title">Legales</h2>

        <div className="rp-leg-fmt-prestamo__grid">
          
          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rp-leg-fmt-prestamo__left">
            
            <h3 className="rp-leg-fmt-prestamo__subtitle">
              Aplicación en <br />
              distintos formatos
            </h3>

            <p className="rp-leg-fmt-prestamo__desc">
              Para el uso correcto requerido por las entidades, los 
              sellos legales deben escalarse según los distintos 
              formatos aplicados en las comunicaciones.
            </p>

            <p className="rp-leg-fmt-prestamo__desc">
              Es importante saber que para las aplicaciones 
              digitales la medida debe ser calculada en píxeles y 
              para imprenta, en centímetros. Esto varía de manera 
              porcentual según las dimensiones.
            </p>

            <p className="rp-leg-fmt-prestamo__desc">
              El tamaño mínimo de cada sello legal es en referencia 
              al tamaño mínimo del "Vigilado SFC".
            </p>

          </div>

          {/* --- COLUMNA DERECHA --- */}
          <div className="rp-leg-fmt-prestamo__right">
            
            <h4 className="rp-leg-fmt-prestamo__right-title">Tamaño mínimo</h4>

            {/* BLOQUE 1: Imprenta (cm) */}
            <div className="rp-leg-fmt-prestamo__block">
                <div className="rp-leg-fmt-prestamo__row">
                    <div className="rp-leg-fmt-prestamo__capsule rp-leg-fmt-prestamo__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt-prestamo__capsule rp-leg-fmt-prestamo__capsule--short">
                        2,5 cm
                    </div>
                </div>
                <span className="rp-leg-fmt-prestamo__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

            {/* BLOQUE 2: Digital (px) */}
            <div className="rp-leg-fmt-prestamo__block">
                <div className="rp-leg-fmt-prestamo__row">
                    <div className="rp-leg-fmt-prestamo__capsule rp-leg-fmt-prestamo__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt-prestamo__capsule rp-leg-fmt-prestamo__capsule--short">
                        40 px
                    </div>
                </div>
                <span className="rp-leg-fmt-prestamo__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-leg-fmt-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}