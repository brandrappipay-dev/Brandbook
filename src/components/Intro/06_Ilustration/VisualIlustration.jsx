import "./visualIllustration.css";

import illustrationImg from "../../../assets/imgs/MarcaRappiPay/Ilustracion_1.png";
import arrowIcon from "../../../assets/imgs/Flecha.svg";
import DownloadButton from "../../Shared/DownloadButton";

export default function VisualIllustration() {
  return (
    <section className="rpbds-illus-section">
      {/* Globales */}
      <div className="rpbds-illus-accent-strip" />
      <div className="rpbds-illus-category-tag">01 Marca RappiPay</div>

      <div className="rpbds-illus-main-wrapper">

        <h2 className="rpbds-illus-hero-title">Ilustraciones</h2>

        <div className="rpbds-illus-layout-grid">

          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rpbds-illus-col-info">

            <p className="rpbds-illus-main-desc">
              Nuestras ilustraciones utilizan una paleta de color extensa y exclusiva,
              parte de un sistema visual flexible, versátil y amigable que nos permite
              comunicar de manera óptima nuestros valores.
              <br /><br />
              Las proporciones y el dinamismo simbolizan cómo RappiPay simplifica tu vida,
              permitiéndote avanzar sin obstáculos y disfrutar de cada momento.
            </p>

            {/* Tarjeta "Uso exclusivo" */}
            <div className="rpbds-illus-info-card">
              <div className="rpbds-illus-card-content">
                <div className="rpbds-illus-card-header">
                  <h3 className="rpbds-illus-card-title">Uso exclusivo</h3>
                  <div className="rpbds-illus-card-icon-box">
                    <img src={arrowIcon} alt="Arrow" />
                  </div>
                </div>

                <div className="rpbds-illus-card-body-text">
                  <p style={{ marginBottom: '5px' }}>Interno</p>
                  <p style={{ marginBottom: '5px' }}>RappiPay</p>
                  <p style={{ marginBottom: '5px', paddingLeft: '15px' }}>- RappiCard</p>
                  <p style={{ marginBottom: '0', paddingLeft: '15px' }}>- RappiCuenta</p>
                </div>
              </div>
            </div>
            <DownloadButton
              url="https://drive.google.com/drive/folders/10XqozTVySIJZweTWjYYiIjSW_bVZ1iOy?usp=drive_link"
              theme="dark"
              className="rp-illu-download-btn"
            />

          </div>
          

          {/* --- COLUMNA DERECHA --- */}
          <div className="rpbds-illus-col-media">

            {/* Imagen Principal */}
            <div className="rpbds-illus-media-frame">
              <img src={illustrationImg} className="rpbds-illus-media-asset" alt="Ilustración RappiPay" />
            </div>

            {/* Gama de Color Superpuesta */}
            <div className="rpbds-illus-color-gamut">
              <span className="rpbds-illus-gamut-caption">GAMA DE COLOR DE ILUSTRACIÓN</span>
              <div className="rpbds-illus-gamut-strips">
                <span style={{ background: '#383838' }} />
                <span style={{ background: '#2e008b' }} />
                <span style={{ background: '#dcdcdc' }} />
                <span style={{ background: '#e0c3fc' }} />
                <span style={{ background: '#ffffff' }} />
                <span style={{ background: '#6a6ce0' }} />
              </div>
            </div>

          </div>

        </div>

      </div>

      <div className="rpbds-illus-legal-footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}