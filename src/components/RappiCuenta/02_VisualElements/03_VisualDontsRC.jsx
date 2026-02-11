import "./03_VisualDosDontsRC.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";


import dontImg1 from "../../../assets/imgs/RappiCuenta/F_Img_1.png"; 
import dontImg2 from "../../../assets/imgs/RappiCuenta/F_Img_2.png"; 
import doImg1 from "../../../assets/imgs/RappiCuenta/F_Img_3.png";     
import doImg2 from "../../../assets/imgs/RappiCuenta/F_Img_4.png";     

export default function PhotoDosDontsAccount() {
  return (
    <section className="rp-pdd-acc" id="photo-dos-donts-account">
      
      {/* Franja lateral */}
      <div className="rp-pdd-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-pdd-acc__bg" />

      {/* HEADER: Píldora + Flecha */}
      <div className="rp-pdd-acc__header">
        <div className="rp-pdd-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-pdd-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-pdd-acc__container">
        
        {/* Título Principal */}
        <h2 className="rp-pdd-acc__title">Fotografía</h2>

        {/* FILA DE SUBTÍTULOS (Aquí está el texto extra) */}
        <div className="rp-pdd-acc__sub-row">
            <h3 className="rp-pdd-acc__subtitle">Do's y Don'ts</h3>
            
            {/* Texto específico de la sección */}
            <span className="rp-pdd-acc__category">
                RappiCuenta Persona Natural <span className="rp-text-highlight">sin comercio</span>
            </span>
        </div>

        {/* --- GRID DO'S & DON'TS --- */}
        <div className="rp-pdd-acc__grid">
          
          {/* COLUMNA DON'T */}
          <div className="rp-pdd-col">
            <div className="rp-badge rp-badge--dont">DON'T</div>
            
            <div className="rp-pdd-list">
              {/* Item 1 */}
              <div className="rp-pdd-item">
                <img src={dontImg1} alt="Incorrecto" className="rp-pdd-img" />
                <div className="rp-icon-cross">✕</div>
              </div>

              {/* Item 2 */}
              <div className="rp-pdd-item">
                <img src={dontImg2} alt="Incorrecto" className="rp-pdd-img" />
                <div className="rp-icon-cross">✕</div>
              </div>
            </div>
          </div>

          {/* COLUMNA DO */}
          <div className="rp-pdd-col">
            <div className="rp-badge rp-badge--do">DO</div>
            
            <div className="rp-pdd-list">
              {/* Item 1 */}
              <div className="rp-pdd-item">
                <img src={doImg1} alt="Correcto" className="rp-pdd-img" />
                <div className="rp-icon-check">✓</div>
              </div>

              {/* Item 2 */}
              <div className="rp-pdd-item">
                <img src={doImg2} alt="Correcto" className="rp-pdd-img" />
                <div className="rp-icon-check">✓</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-pdd-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}