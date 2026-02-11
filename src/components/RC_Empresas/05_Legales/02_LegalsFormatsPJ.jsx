import "./02_legalsFormatsPJ.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

export default function LegalsFormatsPJ() {
  return (
    <section className="rc-pj-leg-fmt" id="pj-legals-formats">
      
      {/* Franja lateral */}
      <div className="rc-pj-leg-fmt__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-leg-fmt__bg" />
      
      {/* HEADER */}
      <div className="rc-pj-leg-fmt__header">
        <div className="rc-pj-leg-fmt__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-leg-fmt__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-leg-fmt__container">
        
        {/* Título pequeño (Breadcrumb) */}
        <h2 className="rc-pj-leg-fmt__title">Legales</h2>

        <div className="rc-pj-leg-fmt__grid">
          
          {/* COLUMNA IZQUIERDA: Textos */}
          <div className="rc-pj-leg-fmt__left">
            
            <h3 className="rc-pj-leg-fmt__subtitle">
              Aplicación en <br />
              distintos formatos
            </h3>

            <p className="rc-pj-leg-fmt__desc">
              Para el uso correcto requerido por las entidades, los sellos legales deben 
              escalarse según los distintos formatos aplicados en las comunicaciones.
            </p>

            <p className="rc-pj-leg-fmt__desc">
              Es importante saber que para las aplicaciones digitales la medida debe ser 
              calculada en píxeles y para imprenta, en centímetros. Esto varía de manera 
              porcentual según las dimensiones.
            </p>

            <p className="rc-pj-leg-fmt__desc">
              El tamaño mínimo de cada sello legal es en referencia al tamaño mínimo del "Vigilado SFC".
            </p>

          </div>

          {/* COLUMNA DERECHA: Cápsulas de tamaño */}
          <div className="rc-pj-leg-fmt__right">
            
            <h4 className="rc-pj-leg-fmt__right-title">Tamaño mínimo</h4>

            {/* BLOQUE 1: Imprenta (cm) */}
            <div className="rc-pj-leg-fmt__block">
                <div className="rc-pj-leg-fmt__row">
                    <div className="rc-pj-leg-fmt__capsule rc-pj-leg-fmt__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rc-pj-leg-fmt__capsule rc-pj-leg-fmt__capsule--short">
                        2,5 cm
                    </div>
                </div>
                <span className="rc-pj-leg-fmt__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

            {/* BLOQUE 2: Digital (px) */}
            <div className="rc-pj-leg-fmt__block">
                <div className="rc-pj-leg-fmt__row">
                    <div className="rc-pj-leg-fmt__capsule rc-pj-leg-fmt__capsule--long">
                        Vigilado SFC
                    </div>
                    <div className="rc-pj-leg-fmt__capsule rc-pj-leg-fmt__capsule--short">
                        40 px
                    </div>
                </div>
                <span className="rc-pj-leg-fmt__caption">
                    *Medida especificada a la altura, el ancho es directamente proporcional al alto.
                </span>
            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-leg-fmt__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}