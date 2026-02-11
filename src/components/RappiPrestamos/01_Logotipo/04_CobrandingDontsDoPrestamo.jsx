import "./04_cobrandingDontsDoPrestamo.css";

// IMÁGENES (Asegúrate de tenerlas)
import cobrandDont from "../../../assets/imgs/RappiPrestamos/Cobranding_Dont.png"; // Ejemplo incorrecto (Logo derecha)
import cobrandDo from "../../../assets/imgs/RappiPrestamos/Cobranding_Do.png";     // Ejemplo correcto (Logo izquierda)

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function CobrandingDontsDoPrestamo() {
  return (
    <section className="rp-cob-dd-prestamo" id="cobranding-dosdonts-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-cob-dd-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-cob-dd-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-cob-dd-prestamo__header">
        <div className="rp-cob-dd-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-cob-dd-prestamo__arrow-icon" />
      </div>

      <div className="rp-cob-dd-prestamo__container">
        
        {/* Títulos */}
        <h2 className="rp-cob-dd-prestamo__title">Cobranding</h2>
        <h3 className="rp-cob-dd-prestamo__subtitle">Do’s y Don’ts</h3>

        <div className="rp-cob-dd-prestamo__grid">
          
          {/* BLOQUE IZQUIERDO (DON'T) */}
          <div className="cob-dd-prestamo-col">
             
             {/* Badge Superior */}
             <div className="cob-dd-badge-container">
                 <span className="cob-dd-badge cob-dd-badge--dont">DON'T</span>
             </div>

             {/* Imagen Central */}
             <div className="cob-dd-img-wrap">
                 <img src={cobrandDont} alt="Uso incorrecto cobranding" />
                 {/* Indicador X flotante */}
                 <div className="cob-dd-indicator cob-dd-cross">X</div>
             </div>

             {/* Texto Inferior */}
             <p className="rp-cob-dd-prestamo__reason">
                 Siempre el cobrand arriba en la parte superior
             </p>

          </div>

          {/* BLOQUE DERECHO (DO) */}
          <div className="cob-dd-prestamo-col">
             
             {/* Badge Superior */}
             <div className="cob-dd-badge-container">
                 <span className="cob-dd-badge cob-dd-badge--do">DO</span>
             </div>

             {/* Imagen Central */}
             <div className="cob-dd-img-wrap">
                 <img src={cobrandDo} alt="Uso correcto cobranding" />
                 {/* Indicador Check flotante */}
                 <div className="cob-dd-indicator cob-dd-check">✓</div>
             </div>

             {/* Texto Inferior (Vacío o explicativo si se requiere) */}
             <p className="rp-cob-dd-prestamo__reason">
                 
             </p>

          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="rp-cob-dd-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}