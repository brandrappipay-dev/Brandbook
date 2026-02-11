import "./01_logoConstructionAccount.css";
// Importa las imágenes
import constrGrid from "../../../assets/imgs/RappiCuenta/Logo_RappiCuenta_CB.png";
import constrPos from "../../../assets/imgs/RappiCuenta/Logo_RappiCuenta_Blanco.png";
import constrNeg from "../../../assets/imgs/RappiCuenta/Logo_RappiCuenta_Negro.png";

// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// IMPORTAR BOTÓN
import DownloadButton from "../../Shared/DownloadButton";

export default function LogoConstructionAccount() {
  return (
    <section className="rc-acc-logo" id="logo-construction-account">
      
      {/* Franja lateral */}
      <div className="rc-acc-logo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-acc-logo__bg" />

      {/* HEADER */}
      <div className="rc-acc-logo__header">
        <div className="rc-acc-logo__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rc-acc-logo__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-acc-logo__container">
        
        {/* Título pequeño sección */}
        <h4 className="rc-acc-logo__section-title">Logotipo</h4>

        {/* --- BLOQUE SUPERIOR --- */}
        <div className="rc-acc-logo__top-row">
          
          <div className="rc-acc-logo__text-col">
            <h2 className="rc-acc-logo__main-title">
              Construcción, área segura y aplicación RappiCuenta
            </h2>
            <p className="rc-acc-logo__desc">
              Al momento de utilizar nuestro logotipo es importante establecer un
              respeto por el área segura, la legibilidad y el medio donde vamos a
              usarlo, ya sea digital e impreso.
            </p>
          </div>

          <div className="rc-acc-logo__img-col">
            <img src={constrGrid} alt="Grid de construcción" className="rc-acc-logo__grid-img" />
          </div>

        </div>

        {/* --- DIVIDER --- */}
        <div className="rc-acc-logo__divider">
          <span className="rc-acc-logo__divider-text">Aplicación Correcta</span>
          <div className="rc-acc-logo__divider-line" />
        </div>

        {/* --- BLOQUE INFERIOR (3 COLUMNAS) --- */}
        <div className="rc-acc-logo__bottom-row">
          
          {/* Columna 1: Positivo */}
          <div className="rc-acc-logo__item">
            <span className="rc-acc-logo__label">POSITIVO</span>
            <div className="rc-acc-logo__box rc-acc-logo__box--light">
              <img src={constrPos} alt="Positivo" />
            </div>
          </div>

          {/* Columna 2: Negativo */}
          <div className="rc-acc-logo__item">
            <span className="rc-acc-logo__label">NEGATIVO</span>
            <div className="rc-acc-logo__box rc-acc-logo__box--dark">
              <img src={constrNeg} alt="Negativo" />
            </div>
          </div>

          {/* Columna 3: Texto Legal + BOTÓN */}
          <div className="rc-acc-logo__legal-col">
            <p>
              Nuestro logotipo solamente podrá usarse en positivo y negativo, y cambiará
              dependiendo el formato en donde pueda ser usado, cualquier otra forma
              no será válida y no se podrá aplicar color para resaltar la marca.
            </p>

        
          </div>

        </div>

      </div>
          {/* BOTÓN DESCARGAR */}
            <DownloadButton 
                url="https://drive.google.com/drive/folders/1-bo1Qe23mrNJIMC8asP3fMG1L-LJoJoy" 
                theme="light" 
                className="rp-logorc-download-btn"
            />

      <div className="rc-acc-logo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}