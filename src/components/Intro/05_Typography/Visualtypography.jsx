import DownloadButton from "../../Shared/DownloadButton";
import "./visualTypography.css";

export default function VisualTypography() {
  return (
    <section className="rp-typo-container">

      {/* BARRA LATERAL DERECHA */}
      <div className="rp-typo-strip" />

      {/* 1. HEADER GLOBAL FLOTANTE */}
      <div className="rp-global-header">
        <span className="rp-header-label">Brand book</span>
        <hr className="rp-header-line" />
      </div>

      {/* 2. CONTENIDO PRINCIPAL (Dos Columnas) */}
      <div className="rp-typo-main">

        {/* --- COLUMNA IZQUIERDA (Negra) --- */}
        <div className="rp-col-left">
          <div className="rp-col-left-content">
            <h2 className="rp-typo-subtitle">Tipografía</h2>

            <div className="rp-typo-big-title">
              <h1>Sequel<br />Sans<br />(Head)</h1>
            </div>

            <p className="rp-typo-meta">Tracking: -40</p>
          

          </div>
             <DownloadButton
              url="https://drive.google.com/drive/folders/16482C26zikDAujPc2fx2HVEYeTPB7WkM"
              theme="dark"
              className=".rp-typo-download-btn"
            />
        </div>

        {/* --- COLUMNA DERECHA (Blanca/Gris) --- */}
        <div className="rp-col-right">

          {/* Parte Superior (Blanca) */}
          <div className="rp-right-top">

            {/* Bloque Headlines */}
            <div className="rp-weight-block">
              <div className="rp-weight-names">
                <span style={{ fontWeight: 700 }}>Bold</span>
                <span style={{ fontWeight: 600 }}>SemiBold</span>
                <span style={{ fontWeight: 500 }}>Medium</span>
              </div>
              <div className="rp-connector">
                <div className="rp-dashed" />
                <span className="rp-label">Headlines</span>
              </div>
            </div>

            {/* Bloque Bodycopy */}
            <div className="rp-weight-block mt-4">
              <div className="rp-weight-names">
                <span style={{ fontWeight: 400 }}>Roman</span>
                <span style={{ fontWeight: 300 }}>Book</span>
              </div>
              <div className="rp-connector">
                <div className="rp-dashed" />
                <span className="rp-label">Bodycopy</span>
              </div>
            </div>

          </div>

          {/* Parte Inferior (Gris) */}
          <div className="rp-right-bottom">
            <p className="rp-sample-text">AaBbCcDd</p>
           
          </div>

        </div>


      </div>

    </section>
  );
}