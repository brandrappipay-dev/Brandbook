import "./photoDosDonts.css"; // Ahora usa su propio CSS

import dontImg1 from "../../../assets/imgs/MarcaRappiPay/F_Img_1.png"; 
import dontImg2 from "../../../assets/imgs/MarcaRappiPay/F_Img_2.png"; 
import doImg1 from "../../../assets/imgs/MarcaRappiPay/F_Img_3.png";     
import doImg2 from "../../../assets/imgs/MarcaRappiPay/F_Img_4.png";     

export default function PhotoDosDonts() {
  return (
    <section className="rpbds-photo-section">
      {/* Elementos Globales de Marca */}
      <div className="rpbds-photo-accent-strip" />
      <div className="rpbds-photo-category-tag">01 Marca RappiPay</div>

      <div className="rpbds-photo-main-wrapper">
        
        {/* Encabezado */}
        <h2 className="rpbds-photo-hero-title">Fotografía</h2>
        <h3 className="rpbds-photo-hero-subtitle">Do's y Don'ts</h3>

        {/* --- GRID DE COMPARACIÓN --- */}
        <div className="rpbds-photo-comparison-grid">
          
          {/* COLUMNA: DON'T */}
          <div className="rpbds-photo-col-status">
            <div className="rpbds-photo-badge rpbds-photo-badge--negative">DON'T</div>
            
            <div className="rpbds-photo-items-list">
              <div className="rpbds-photo-card-item">
                <div className="rpbds-photo-media-frame">
                  <img src={dontImg1} alt="Fotografía incorrecta uso" />
                </div>
                <div className="rpbds-photo-status-icon rpbds-photo-status-icon--fail">✕</div>
              </div>

              <div className="rpbds-photo-card-item">
                <div className="rpbds-photo-media-frame">
                  <img src={dontImg2} alt="Fotografía incorrecta estilo" />
                </div>
                <div className="rpbds-photo-status-icon rpbds-photo-status-icon--fail">✕</div>
              </div>
            </div>
          </div>

          {/* COLUMNA: DO */}
          <div className="rpbds-photo-col-status">
            <div className="rpbds-photo-badge rpbds-photo-badge--positive">DO</div>
            
            <div className="rpbds-photo-items-list">
              <div className="rpbds-photo-card-item">
                <div className="rpbds-photo-media-frame">
                  <img src={doImg1} alt="Fotografía correcta uso" />
                </div>
                <div className="rpbds-photo-status-icon rpbds-photo-status-icon--success">✓</div>
              </div>

              <div className="rpbds-photo-card-item">
                <div className="rpbds-photo-media-frame">
                  <img src={doImg2} alt="Fotografía correcta estilo" />
                </div>
                <div className="rpbds-photo-status-icon rpbds-photo-status-icon--success">✓</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="rpbds-photo-legal-footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}