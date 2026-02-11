import "./02_shootingContextoPrestamo.css";

// IMÁGENES NUEVAS (Contexto)
import shootingContextCollage from "../../../assets/imgs/RappiPrestamos/Collage_Prestamos_2.png"; 
import paletteContextImg from "../../../assets/imgs/RappiPrestamos/Paleta_Prestamos_2.png";     

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function ShootingContextoPrestamo() {
  return (
    <section className="rp-shooting-context-prestamo" id="shooting-context-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-shooting-context-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-shooting-context-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-shooting-context-prestamo__header">
        <div className="rp-shooting-context-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-shooting-context-prestamo__arrow-icon" />
      </div>

      <div className="rp-shooting-context-prestamo__container">
        
        {/* Título Principal */}
        <h2 className="rp-shooting-context-prestamo__title">Elementos visuales</h2>
        
        {/* Subtítulo Actualizado */}
        <h3 className="rp-shooting-context-prestamo__subtitle">SHOOTING CONTEXTO</h3>

        {/* 1. IMAGEN COLLAGE */}
        <div className="rp-shooting-context-prestamo__collage-wrapper">
          <img 
            src={shootingContextCollage} 
            alt="Shooting Contexto RappiPréstamo" 
            className="rp-shooting-img" 
          />
        </div>

        {/* 2. FILA PALETA DE COLOR */}
        <div className="rp-shooting-context-prestamo__palette-row">
            <span className="rp-palette-label">PALETA DE COLOR</span>
            
            <div className="rp-palette-img-wrapper">
                <img 
                    src={paletteContextImg} 
                    alt="Barra de Paleta de Color Contexto" 
                    className="rp-palette-img"
                />
            </div>
        </div>

      </div>
       <DownloadButton
                      url={"https://drive.google.com/drive/folders/1uiYfoZqr6Z44toVAXy1X8Dl8-ERcPaxH"}
                      theme="dark"
                      className="rp-constr-download-btn"
                  />

      {/* Footer */}
      <div className="rp-shooting-context-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}