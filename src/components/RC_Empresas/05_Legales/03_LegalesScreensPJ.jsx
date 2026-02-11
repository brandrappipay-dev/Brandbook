import "./03_legalsScreensPJ.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

// IMÁGENES FORMATOS (Asegúrate de tenerlas en RC_Empresas)
import img1x1 from "../../../assets/imgs/RC_Empresas/Legals_1x1_PJ.png";
import img9x16 from "../../../assets/imgs/RC_Empresas/Legals_9x16_PJ.png";
import img4x5 from "../../../assets/imgs/RC_Empresas/Legals_4x5_PJ.png";
import img16x9 from "../../../assets/imgs/RC_Empresas/Legals_16x9_PJ.png";

export default function LegalsScreensPJ() {
  return (
    <section className="rc-pj-scr" id="pj-legals-screens">
      
      {/* Franja lateral */}
      <div className="rc-pj-scr__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-scr__bg" />

      {/* HEADER */}
      <div className="rc-pj-scr__header">
        <div className="rc-pj-scr__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-scr__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-scr__container">
        
        {/* Título Pequeño */}
        <h2 className="rc-pj-scr__title">Legales</h2>

        {/* Bloque de Texto Centrado */}
        <div className="rc-pj-scr__center-block">
            <h3 className="rc-pj-scr__subtitle">
                Aplicación en distintos formatos
            </h3>
            <p className="rc-pj-scr__desc">
                Según los requerimientos de cada entidad, cada sello legal debe ser legible en cada uno de los formatos.<br />
                La medida en cada formato es tomada en referencia al sello "Vigilado SFC".
            </p>
        </div>

        {/* Grid de 4 Formatos */}
        <div className="rc-pj-scr__grid">
          
          {/* FORMATO 1:1 */}
          <div className="rc-pj-scr__item">
            <span className="rc-pj-scr__format-name">Formato 1:1</span>
            <div className="rc-pj-scr__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rc-pj-scr__img-container">
                <img src={img1x1} alt="Formato 1:1" className="rc-pj-scr__img" />
            </div>
          </div>

          {/* FORMATO 9:16 */}
          <div className="rc-pj-scr__item">
            <span className="rc-pj-scr__format-name">Formato 9:16</span>
            <div className="rc-pj-scr__dim-pill">Al: &nbsp; 260 px</div>
            <div className="rc-pj-scr__img-container">
                <img src={img9x16} alt="Formato 9:16" className="rc-pj-scr__img" />
            </div>
          </div>

          {/* FORMATO 4:5 */}
          <div className="rc-pj-scr__item">
            <span className="rc-pj-scr__format-name">Formato 4:5</span>
            <div className="rc-pj-scr__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rc-pj-scr__img-container">
                <img src={img4x5} alt="Formato 4:5" className="rc-pj-scr__img" />
            </div>
          </div>

          {/* FORMATO 16:9 */}
          <div className="rc-pj-scr__item rc-pj-scr__item--wide">
            <span className="rc-pj-scr__format-name">Formato 16:9</span>
            <div className="rc-pj-scr__dim-pill">Al: &nbsp; 205 px</div>
            <div className="rc-pj-scr__img-container">
                <img src={img16x9} alt="Formato 16:9" className="rc-pj-scr__img" />
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-scr__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}