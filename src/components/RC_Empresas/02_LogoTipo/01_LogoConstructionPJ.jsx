import "./01_logoConstructionPJ.css";

import constrGrid from "../../../assets/imgs/RC_Empresas/Logo_PJ_1.png"; 
import constrPos from "../../../assets/imgs/RC_Empresas/Logo_PJ_Positivo.png"; 
import constrNeg from "../../../assets/imgs/RC_Empresas/Logo_PJ_Negativo.png"; 

// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function LogoConstructionPJ() {
  return (
    <section className="rc-pj-constr" id="pj-logo-construction">
      
      {/* Franja lateral */}
      <div className="rc-pj-constr__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-constr__bg" />

      {/* HEADER */}
      <div className="rc-pj-constr__header">
        <div className="rc-pj-constr__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-constr__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-constr__container">
        
        {/* Título pequeño sección */}
        <h4 className="rc-pj-constr__section-title">Logotipo</h4>

        {/* --- BLOQUE SUPERIOR --- */}
        <div className="rc-pj-constr__top-row">
          
          <div className="rc-pj-constr__text-col">
            <h2 className="rc-pj-constr__main-title">
              Construcción, área segura y aplicación RappiCuenta Empresas
            </h2>
            <p className="rc-pj-constr__desc">
              Al momento de utilizar nuestro logotipo es importante establecer un
              respeto por el área segura, la legibilidad y el medio donde vamos a
              usarlo, ya sea digital e impreso.
            </p>
          </div>

          <div className="rc-pj-constr__img-col">
            <img src={constrGrid} alt="Grid de construcción Empresas" className="rc-pj-grid-img" />
          </div>

        </div>

        {/* --- DIVIDER --- */}
        <div className="rc-pj-constr__divider">
          <span className="rc-pj-divider-text">Aplicación Correcta</span>
          <div className="rc-pj-divider-line" />
        </div>

        {/* --- BLOQUE INFERIOR (3 COLUMNAS) --- */}
        <div className="rc-pj-constr__bottom-row">
          
          {/* Columna 1: Positivo */}
          <div className="rc-pj-logo-item">
            <span className="rc-pj-logo-label">POSITIVO</span>
            {/* Fondo blanco */}
            <div className="rc-pj-logo-box rc-pj-logo-box--light">
              <img src={constrPos} alt="Aplicación Positiva" />
            </div>
          </div>

          {/* Columna 2: Negativo */}
          <div className="rc-pj-logo-item">
            <span className="rc-pj-logo-label">NEGATIVO</span>
            {/* Fondo negro */}
            <div className="rc-pj-logo-box rc-pj-logo-box--dark">
              <img src={constrNeg} alt="Aplicación Negativa" />
            </div>
          </div>

          {/* Columna 3: Texto Legal */}
          <div className="rc-pj-constr__legal">
            <p>
              Nuestro logotipo solamente podrá usarse en positivo y negativo, y cambiará
              dependiendo el formato en donde pueda ser usado, cualquier otra forma
              no será válida y no se podrá aplicar color para resaltar la marca.
            </p>
          </div>

        </div>

      </div>

        <DownloadButton
              url="https://drive.google.com/drive/folders/1dWtuy8EXxl-FNuGcjrXmeEd2GBLsdv-h"
              theme="light"
              className="rp-logorc-download-btn"
            />

      <div className="rc-pj-constr__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}