import "./03_photographyDosDontsPJ.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// IMÁGENES DE EJEMPLO 
import dontImg1 from "../../../assets/imgs/RC_Empresas/Photo_Dont_1.png"; 
import dontImg2 from "../../../assets/imgs/RC_Empresas/Photo_Dont_2.png"; 
import doImg1 from "../../../assets/imgs/RC_Empresas/Photo_Do_1.png";     
import doImg2 from "../../../assets/imgs/RC_Empresas/Photo_Do_2.png";     

export default function PhotographyDosDontsPJ() {
  return (
    <section className="rc-pj-pdd" id="pj-photo-dos-donts">
      
      {/* Franja lateral */}
      <div className="rc-pj-pdd__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-pdd__bg" />

      {/* HEADER */}
      <div className="rc-pj-pdd__header">
        <div className="rc-pj-pdd__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-pdd__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-pdd__container">
        
        {/* Título Principal */}
        <h2 className="rc-pj-pdd__title">Fotografía</h2>

        {/* Subtítulo + Warning */}
        <div className="rc-pj-pdd__meta-row">
            <h3 className="rc-pj-pdd__subtitle">Do’s y Don’ts</h3>
            <span className="rc-pj-pdd__warning">
                ESTE PRODUCTO NO UTILIZAMOS EL GRADIENT.
            </span>
        </div>

        {/* --- GRID --- */}
        <div className="rc-pj-pdd__grid">
          
          {/* COLUMNA DON'T */}
          <div className="rc-pj-pdd-col">
            <div className="rc-pj-badge rc-pj-badge--dont">DON'T</div>
            
            <div className="rc-pj-pdd-list">
              {/* Item 1 */}
              <div className="rc-pj-pdd-item">
                <img src={dontImg1} alt="Incorrecto: Texto sobre imagen" className="rc-pj-pdd-img" />
                <div className="rc-pj-icon-cross">✕</div>
              </div>

              {/* Item 2 */}
              <div className="rc-pj-pdd-item">
                <img src={dontImg2} alt="Incorrecto: Uso de Gradient" className="rc-pj-pdd-img" />
                <div className="rc-pj-icon-cross">✕</div>
              </div>
            </div>
          </div>

          {/* COLUMNA DO */}
          <div className="rc-pj-pdd-col">
            <div className="rc-pj-badge rc-pj-badge--do">DO</div>
            
            <div className="rc-pj-pdd-list">
              {/* Item 1 */}
              <div className="rc-pj-pdd-item">
                <img src={doImg1} alt="Correcto: Fondo negro sólido" className="rc-pj-pdd-img" />
                <div className="rc-pj-icon-check">✓</div>
              </div>

              {/* Item 2 */}
              <div className="rc-pj-pdd-item">
                <img src={doImg2} alt="Correcto: Fondo claro sólido" className="rc-pj-pdd-img" />
                <div className="rc-pj-icon-check">✓</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-pdd__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}