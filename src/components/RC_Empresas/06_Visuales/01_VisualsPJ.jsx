import "./01_visualsPJ.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

// TUS 4 IMÁGENES
import img1 from "../../../assets/imgs/RC_Empresas/Visual_1_PJ.png";
import img2 from "../../../assets/imgs/RC_Empresas/Visual_2_PJ.png";
import img3 from "../../../assets/imgs/RC_Empresas/Visual_3_PJ.png";
import img4 from "../../../assets/imgs/RC_Empresas/Visual_4_PJ.png";

export default function VisualsPJ() {
  return (
    <section className="rc-pj-last" id="pj-visuals-final">
      
      {/* Franja lateral */}
      <div className="rc-pj-last__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-last__bg" />

      {/* HEADER */}
      <div className="rc-pj-last__header">
        <div className="rc-pj-last__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-last__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-last__container">
        
        {/* Título */}
        <h2 className="rc-pj-last__title">Visuales</h2>

        {/* Grid 2x2 */}
        <div className="rc-pj-last__grid">
          <div className="rc-pj-last__item">
            <img src={img1} alt="Visual Dark Laptop" />
          </div>
          <div className="rc-pj-last__item">
            <img src={img2} alt="Visual Light Laptop" />
          </div>
          <div className="rc-pj-last__item">
            <img src={img3} alt="Visual Dark Man" />
          </div>
          <div className="rc-pj-last__item">
            <img src={img4} alt="Visual Light Man" />
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-last__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}