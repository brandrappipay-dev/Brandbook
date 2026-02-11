import "./visualPhotography.css";
import photoCollage from "../../../assets/imgs/MarcaRappiPay/F_Collage_1.png";
import arrowIcon from "../../../assets/imgs/Flecha.svg";
import DownloadButton from "../../Shared/DownloadButton";

export default function VisualPhotography() {
  return (
    <section className="rpbds-vconcepts-section">
      <div className="rpbds-vconcepts-accent-strip" />
      <div className="rpbds-vconcepts-category-tag">01 Marca RappiPay</div>

      <div className="rpbds-vconcepts-main-wrapper">
        <h2 className="rpbds-vconcepts-hero-title">Fotografía</h2>

        <div className="rpbds-vconcepts-layout-grid">

          <div className="rpbds-vconcepts-col-info">
            <p className="rpbds-vconcepts-main-desc">
              Definimos nuestra identidad visual en dos
              universos fotográficos clave.
              El primero, 'Contextos', nos sumerge en el
              día a día de nuestros usuarios para lograr
              una conexión auténtica y cercana.

              <br /><br />
              El segundo, <strong>'Personajes'</strong>, utiliza fondos limpios
              para proyectar nuestra identidad,
              creando una imagen de marca potente,
              clara y memorable

            </p>

            <div className="rpbds-vconcepts-info-card">
              <div className="rpbds-vconcepts-card-header">
                <h3 className="rpbds-vconcepts-card-title">Personas</h3>
                <div className="rpbds-vconcepts-card-icon-box">
                  <img src={arrowIcon} alt="Arrow" style={{ width: '100%' }} />
                </div>
              </div>
              <div className="rpbds-vconcepts-card-body-text">
                <p>Foco total en la actitud.
                  Este shoot de 'Personajes' usa un fondo
                  limpio para que la confianza sea la única
                  protagonista. Es la personificación del
                  control financiero: moderno, seguro y
                  accesible.
                  Pura identidad de marca</p>
                <span className="rpbds-vconcepts-card-highlight">Pura identidad de marca</span>
              </div>
            </div>
          
          </div>
         

          <div className="rpbds-vconcepts-col-media">
            <p className="rpbds-vconcepts-feature-quote">
              La seña en la sien es nuestra firma...
            </p>

            <div className="rpbds-vconcepts-media-frame">
              <img src={photoCollage} className="rpbds-vconcepts-media-asset" alt="Collage personajes" />
            </div>

            <div className="rpbds-vconcepts-color-gamut">
              <div className="rpbds-vconcepts-gamut-strips">
                <span style={{ background: '#dcdcdc' }} />
                <span style={{ background: '#f5f5f5' }} />
                <span style={{ background: '#e0e0e0' }} />
                <span style={{ background: '#333333' }} />
              </div>
              <span className="rpbds-vconcepts-gamut-caption">GAMA DE COLOR DE SHOOT</span>
            </div>
          </div>
        </div>
      </div>
         <DownloadButton
              url="https://drive.google.com/drive/folders/1Tey4tCFp3ooeiJdcyH6H4WHrztZXDlDK?usp=drive_link"
              theme="dark"
              className="rp-constr-download-btn"
            />

      <div className="rpbds-vconcepts-legal-footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}