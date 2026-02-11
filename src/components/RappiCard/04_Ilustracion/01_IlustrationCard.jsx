import "./01_illustrationsCard.css";
// Imágenes
import illuLeft from "../../../assets/imgs/RappiCard/Ilu_Card_.png";   // Personaje sentado
import illuRight from "../../../assets/imgs/RappiCard/Ilu_Card_2.png"; // Personaje pie
import illuPalette from "../../../assets/imgs/RappiCard/Paleta_Ilu.png"; // Barrita de color

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function IllustrationsCard() {
  return (
    <section className="rp-illu-card" id="illustrations-card">
      
      {/* Franja lateral */}
      <div className="rp-illu-card__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-illu-card__bg" />

      {/* HEADER */}
      <div className="rp-illu-card__header">
        <div className="rp-illu-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-illu-card__arrow-icon" />
      </div>

      <div className="rp-illu-card__container">
        
        {/* Título Principal */}
        <h2 className="rp-illu-card__title">Ilustraciones</h2>

        {/* --- GRID DE 2 COLUMNAS --- */}
        <div className="rp-illu-card__grid">
          
          {/* Columna Izquierda: Personaje Sentado */}
          <div className="rp-illu-card__col">
            <img 
              src={illuLeft} 
              alt="Ilustración RappiCard Sentado" 
              className="rp-illu-img" 
            />
          </div>

          {/* Columna Derecha: Personaje Pie + Paleta */}
          <div className="rp-illu-card__col rp-illu-card__col--right">
            
            {/* Personaje */}
            <img 
              src={illuRight} 
              alt="Ilustración RappiCard Pie" 
              className="rp-illu-img" 
            />

            {/* Bloque de Paleta (Alineado a la derecha o debajo) */}
            <div className="rp-illu-card__palette-block">
                <span className="rp-illu-card__label">
                    GAMA DE COLOR DE ILUSTRACIÓN
                </span>
                <img 
                    src={illuPalette} 
                    alt="Paleta Ilustración" 
                    className="rp-illu-palette-img" 
                />
            </div>

          </div>

        </div>

      </div>
         <DownloadButton
              url="https://drive.google.com/drive/folders/1V7CoqOf-ZXIuKPH8NVJ2GNghwtKHtbcO"
              theme="dark"
              className="rp-constr-download-btn"
            />

      {/* Footer */}
      <div className="rp-illu-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}