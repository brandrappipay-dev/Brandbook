import "./02_legalsFormatsAccount.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LegalsFormatsAccount() {
  return (
    <section className="rp-leg-fmt-acc" id="legals-formats-account">
      
      {/* Franja lateral */}
      <div className="rp-leg-fmt-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-leg-fmt-acc__bg" />

      {/* HEADER */}
      <div className="rp-leg-fmt-acc__header">
        <div className="rp-leg-fmt-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-leg-fmt-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-leg-fmt-acc__container">
        
        {/* Título Pequeño (Breadcrumb) */}
        <h2 className="rp-leg-fmt-acc__title">Legales</h2>

        <div className="rp-leg-fmt-acc__grid">
          
          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rp-leg-fmt-acc__left">
            
            <h3 className="rp-leg-fmt-acc__subtitle">
              Aplicación en <br />
              distintos formatos
            </h3>

            <p className="rp-leg-fmt-acc__desc">
              Para el uso correcto requerido por las entidades, los 
              sellos legales deben escalarse según los distintos 
              formatos aplicados en las comunicaciones.
            </p>

            <p className="rp-leg-fmt-acc__desc">
              Es importante saber que para las aplicaciones 
              digitales la medida debe ser calculada en píxeles y 
              para imprenta, en centímetros. Esto varía de manera 
              porcentual según las dimensiones.
            </p>

            <p className="rp-leg-fmt-acc__desc">
              El tamaño mínimo de cada sello legal es en referencia 
              al tamaño mínimo del "Vigilado SFC".
            </p>

          </div>

          {/* --- COLUMNA DERECHA --- */}
          <div className="rp-leg-fmt-acc__right">
            
            <h4 className="rp-leg-fmt-acc__right-title">Tamaño mínimo</h4>

            {/* BLOQUE 1: Imprenta (cm) */}
            <div className="rp-leg-fmt-acc__block">
                <div className="rp-leg-fmt-acc__row">
                    <div className="rp-leg-fmt-acc__capsule rp-leg-fmt-acc__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt-acc__capsule rp-leg-fmt-acc__capsule--short">
                        2,5 cm
                    </div>
                </div>
                <span className="rp-leg-fmt-acc__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

            {/* BLOQUE 2: Digital (px) */}
            <div className="rp-leg-fmt-acc__block">
                <div className="rp-leg-fmt-acc__row">
                    <div className="rp-leg-fmt-acc__capsule rp-leg-fmt-acc__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rp-leg-fmt-acc__capsule rp-leg-fmt-acc__capsule--short">
                        40 px
                    </div>
                </div>
                <span className="rp-leg-fmt-acc__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-leg-fmt-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}