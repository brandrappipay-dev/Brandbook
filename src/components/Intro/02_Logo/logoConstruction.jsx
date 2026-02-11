import "./logoConstruction.css";
import constrGrid from "../../../assets/imgs/MarcaRappiPay/Logo_AreaSegura_1.png";
import constrPos from "../../../assets/imgs/MarcaRappiPay/Logo_Area_2.png";
import constrNeg from "../../../assets/imgs/MarcaRappiPay/Logo_Area_3.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function LogoConstruction() {
  return (
    <section className="rp-construction" id="logo-construction">
      <div className="rp-construction__strip" />
      <div className="rp-construction__tag">01 Marca RappiPay</div>

      <div className="rp-construction__container">
        
        {/* Título pequeño sección */}
        <h4 className="rp-construction__section-title">Logotipo</h4>

        {/* --- BLOQUE SUPERIOR --- */}
        <div className="rp-construction__top-row">
          
          <div className="rp-construction__text-col">
            <h2 className="rp-construction__main-title">
              Construcción, área segura y aplicación RappiPay
            </h2>
            <p className="rp-construction__desc">
              Al momento de utilizar nuestro logotipo es importante establecer un
              respeto por el área segura, la legibilidad y el medio donde vamos a
              usarlo, ya sea digital e impreso.
            </p>
          </div>

          <div className="rp-construction__img-col">
            <img src={constrGrid} alt="Grid de construcción" className="rp-grid-img" />
          </div>

        </div>

        {/* --- DIVIDER --- */}
        <div className="rp-construction__divider">
          <span className="rp-divider-text">Aplicación Correcta</span>
          <div className="rp-divider-line" />
        </div>

        {/* --- BLOQUE INFERIOR (AHORA SON 3 COLUMNAS DIRECTAS) --- */}
        <div className="rp-construction__bottom-row">
          
          {/* Columna 1: Positivo */}
          <div className="rp-logo-item">
            <span className="rp-logo-label">POSITIVO</span>
            <div className="rp-logo-box rp-logo-box--white">
              <img src={constrPos} alt="Positivo" />
            </div>
          </div>

          {/* Columna 2: Negativo */}
          <div className="rp-logo-item">
            <span className="rp-logo-label">NEGATIVO</span>
            <div className="rp-logo-box">
              <img src={constrNeg} alt="Negativo" />
            </div>
          </div>

          {/* Columna 3: Texto Legal */}
          <div className="rp-construction__legal">
            <p>
              Nuestra marca solamente podrá usarse en positivo y negativo, y cambiará
              dependiendo el formato en donde pueda ser usado, cualquier otra forma
              no será válida y no se podrá aplicar color para resaltar la marca.
            </p>
          </div>

          <DownloadButton 
                url="https://drive.google.com/drive/folders/1t8f4QhGmTct0qLvaW2jU1SXawK1hdgyL?usp=drive_link" 
                theme="dark" 
                className="rp-constr-download-btn"
            />

        </div>

      </div>

      <div className="rp-construction__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}