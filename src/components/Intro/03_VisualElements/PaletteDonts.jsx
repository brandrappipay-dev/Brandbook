import "./paletteDosDonts.css";

import dontImg1 from "../../../assets/imgs/MarcaRappiPay/P_img_1.png";
import dontImg2 from "../../../assets/imgs/MarcaRappiPay/P_img_2.png"; 
import doImg1 from "../../../assets/imgs/MarcaRappiPay/P_img_3.png";     
import doImg2 from "../../../assets/imgs/MarcaRappiPay/P_img_4.png";     

export default function PaletteDosDonts() {
  return (
    <section className="rpbds-palette-section">
      {/* Globales */}
      <div className="rpbds-palette-accent-strip" />
      <div className="rpbds-palette-category-tag">01 Marca RappiPay</div>

      <div className="rpbds-palette-main-wrapper">
        
        {/* Encabezado */}
        <h2 className="rpbds-palette-hero-title">Paleta de color</h2>
        <h3 className="rpbds-palette-hero-subtitle">Do's y Don'ts</h3>

        {/* --- GRID PRINCIPAL --- */}
        <div className="rpbds-palette-comparison-grid">
          
          {/* COLUMNA IZQUIERDA: DON'T */}
          <div className="rpbds-palette-col-status">
            <div className="rpbds-palette-badge rpbds-palette-badge--negative">DON'T</div>
            
            <div className="rpbds-palette-items-list">
              {/* Item 1 */}
              <div className="rpbds-palette-card-item">
                <div className="rpbds-palette-media-frame">
                  <img src={dontImg1} alt="Uso incorrecto degradado" />
                </div>
                <div className="rpbds-palette-status-icon rpbds-palette-status-icon--fail">✕</div>
              </div>

              {/* Item 2 */}
              <div className="rpbds-palette-card-item">
                <div className="rpbds-palette-media-frame">
                  <img src={dontImg2} alt="Uso incorrecto contraste bajo" />
                </div>
                <div className="rpbds-palette-status-icon rpbds-palette-status-icon--fail">✕</div>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: DO */}
          <div className="rpbds-palette-col-status">
            <div className="rpbds-palette-badge rpbds-palette-badge--positive">DO</div>
            
            <div className="rpbds-palette-items-list">
              {/* Item 1 */}
              <div className="rpbds-palette-card-item">
                <div className="rpbds-palette-media-frame">
                  <img src={doImg1} alt="Uso correcto fondo blanco" />
                </div>
                <div className="rpbds-palette-status-icon rpbds-palette-status-icon--success">✓</div>
              </div>

              {/* Item 2 */}
              <div className="rpbds-palette-card-item">
                <div className="rpbds-palette-media-frame">
                  <img src={doImg2} alt="Uso correcto fondo negro" />
                </div>
                <div className="rpbds-palette-status-icon rpbds-palette-status-icon--success">✓</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      <div className="rpbds-palette-legal-footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}