import "./visualPhotography.css";
import contextCollage from "../../../assets/imgs/MarcaRappiPay/F_Collage_2.png";
import arrowIcon from "../../../assets/imgs/Flecha.svg";
import DownloadButton from "../../Shared/DownloadButton";

export default function VisualContext() {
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

              <br /><br />
              El primero, <strong>'Contextos'</strong>, nos sumerge en el día a día de nuestros usuarios para lograr
              una conexión auténtica y cercana.
              El segundo,<strong> 'Personajes'</strong>, utiliza fondos
              limpios para proyectar nuestra identidad,
              creando una imagen de marca potente,
              clara y memorable
            </p>

            <div className="rpbds-vconcepts-info-card">
              <div className="rpbds-vconcepts-card-header">
                <h3 className="rpbds-vconcepts-card-title">Contexto</h3>
                <div className="rpbds-vconcepts-card-icon-box">
                  <img src={arrowIcon} alt="Arrow" style={{ width: '100%' }} />
                </div>
              </div>
              <div className="rpbds-vconcepts-card-body-text">
                <p>Aquí conectamos con la vida real.
                  Este shoot de 'Contexto' nos sitúa en un
                  momento cotidiano para ser cercanos y
                  útiles. No vendemos una app, mostramos
                  cómo nuestras herramientas financieras
                  potencian y facilitan las finanzas del día a
                  día</p>
              </div>
            </div>
       
          </div>

          <div className="rpbds-vconcepts-col-media">
            <div className="rpbds-vconcepts-media-frame">
              <img src={contextCollage} className="rpbds-vconcepts-media-asset" alt="Collage contexto" />
            </div>

            <div className="rpbds-vconcepts-color-gamut">
              <div className="rpbds-vconcepts-gamut-strips">
                <span style={{ background: '#9ea2a5', width: '35px' }} />
                <span style={{ background: '#8d8179', width: '35px' }} />
                <span style={{ background: '#e6e8ea', width: '35px' }} />
                <span style={{ background: '#eeede2', width: '35px' }} />
                <span style={{ background: '#e1e6e9', width: '35px' }} />
                <span style={{ background: '#222528', width: '35px' }} />
                <span style={{ background: '#dac7b4', width: '35px' }} />
                <span style={{ background: '#fdd06d', width: '35px' }} />
                <span style={{ background: '#cfcfcf', width: '35px' }} />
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