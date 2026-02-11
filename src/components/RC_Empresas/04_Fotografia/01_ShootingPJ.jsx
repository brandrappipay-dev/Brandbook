import "./01_shootingPJ.css";
// Imagen del collage completo
import shootingCollage from "../../../assets/imgs/RC_Empresas/Collage_PJ.png"; 

// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 
import DownloadButton from "../../Shared/DownloadButton";

export default function ShootingPJ() {
  return (
    <section className="rc-pj-shoot" id="pj-shooting">
      
      {/* Franja lateral */}
      <div className="rc-pj-shoot__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-shoot__bg" />
      
      {/* HEADER */}
      <div className="rc-pj-shoot__header">
        <div className="rc-pj-shoot__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-shoot__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-shoot__container">
        
        {/* Título de Sección */}
        <h2 className="rc-pj-shoot__title">Elementos visuales</h2>

        {/* Subtítulo SHOOTING centrado */}
        <h3 className="rc-pj-shoot__subtitle">S H O O T I N G</h3>

        {/* Imagen Collage */}
        <div className="rc-pj-shoot__image-wrapper">
          <img 
            src={shootingCollage} 
            alt="Shooting RappiCuenta Empresas" 
            className="rc-pj-shoot__img" 
          />
        </div>

      </div>
          <DownloadButton
                    url="https://drive.google.com/drive/folders/1pz-fyLCNJtppFgE71JY9awCqU4-qA0bV"
                    theme="light"
                    className="rp-logorc-download-btn"
                  />

      {/* Footer */}
      <div className="rc-pj-shoot__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}