import "./01_logoConstructionCard.css";
// Imágenes (Asegúrate de tenerlas o cambia los nombres)
import constrGrid from "../../../assets/imgs/RappiCard/Logo_RappiCard.png";
import constrPos from "../../../assets/imgs/RappiCard/Logo_Card_Blanco.png"; // Logo Negro
import constrNeg from "../../../assets/imgs/RappiCard/Logo_Card_Negro.png"; // Logo Blanco

// Assets generales (Flecha blanca para fondo oscuro)
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton"

export default function LogoConstructionCard() {
  return (
    <section className="rp-constr-card" id="logo-construction-card">
      
      {/* Franja lateral */}
      <div className="rp-constr-card__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-constr-card__bg" />

      {/* HEADER */}
      <div className="rp-constr-card__header">
        <div className="rp-constr-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-constr-card__arrow-icon" />
      </div>

      <div className="rp-constr-card__container">
        
        {/* Título pequeño sección */}
        <h4 className="rp-constr-card__section-title">Logotipo</h4>

        {/* --- BLOQUE SUPERIOR --- */}
        <div className="rp-constr-card__top-row">
          
          <div className="rp-constr-card__text-col">
            <h2 className="rp-constr-card__main-title">
              Construcción, área segura y aplicación RappiCard
            </h2>
            <p className="rp-constr-card__desc">
              Al momento de utilizar nuestro logotipo es importante establecer un
              respeto por el área segura, la legibilidad y el medio donde vamos a
              usarlo, ya sea digital e impreso.
            </p>
          </div>

          {/* Imagen del Grid (Derecha) */}
          <div className="rp-constr-card__img-col">
            <img src={constrGrid} alt="Grid de construcción RappiCard" className="rp-grid-img" />
          </div>

        </div>

        {/* --- DIVIDER --- */}
        <div className="rp-constr-card__divider">
          <span className="rp-divider-text">Aplicación Correcta</span>
          <div className="rp-divider-line" />
        </div>

        {/* --- BLOQUE INFERIOR (3 COLUMNAS) --- */}
        <div className="rp-constr-card__bottom-row">
          
          {/* Columna 1: Positivo (Fondo Blanco, Logo Negro) */}
          <div className="rp-logo-item">
            <span className="rp-logo-label">POSITIVO</span>
            <div className="rp-logo-box rp-logo-box--light">
              <img src={constrPos} alt="Logo Positivo" />
            </div>
          </div>

          {/* Columna 2: Negativo (Fondo Negro, Logo Blanco) */}
          <div className="rp-logo-item">
            <span className="rp-logo-label">NEGATIVO</span>
            <div className="rp-logo-box rp-logo-box--dark">
              <img src={constrNeg} alt="Logo Negativo" />
            </div>
          </div>

          {/* Columna 3: Texto Legal */}
          <div className="rp-constr-card__legal">
            <p>
              Nuestra marca solamente podrá usarse en positivo y negativo, y cambiará
              dependiendo el formato en donde pueda ser usado, cualquier otra forma
              no será válida y no se podrá aplicar color para resaltar la marca.
            </p>
          </div>

        </div>

      </div>
          <DownloadButton
                      url="https://drive.google.com/drive/folders/1n3ObiIhc1HG4j3hyx7O9nLdFhcUEeZYB"
                      theme="dark" 
                      className="rp-constr-download-btn"
                  />

      <div className="rp-constr-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}