import "./shootingTemplate.css";
// Assets fijos
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function ShootingTemplate({ 
  collageImage, 
  paletteImage, 
  captionContent,
  downloadUrl
}) {
  return (
    <section className="rp-shoot-tmpl">
      
      {/* Franja lateral */}
      <div className="rp-shoot-tmpl__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-shoot-tmpl__bg" />

      {/* HEADER: Píldora + Flecha */}
      <div className="rp-shoot-tmpl__header">
        <div className="rp-shoot-tmpl__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-shoot-tmpl__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-shoot-tmpl__container">
        
        {/* Título Principal */}
        <h2 className="rp-shoot-tmpl__title">Elementos visuales</h2>

        {/* Imagen del Collage */}
        <div className="rp-shoot-tmpl__image-wrapper">
          <img 
            src={collageImage} 
            alt="Shooting Collage" 
            className="rp-shoot-tmpl__collage" 
          />
        </div>

        {/* Pie de foto con Paleta */}
        <div className="rp-shoot-tmpl__caption-row">
          <span className="rp-shoot-tmpl__caption-text">
            {captionContent}
          </span>
          <img 
            src={paletteImage} 
            alt="Paleta de colores" 
            className="rp-shoot-tmpl__palette" 
          />
           <DownloadButton
                      url={downloadUrl}
                      theme="light" 
                      className="rp-shootRc-download-btn"
                  />
        </div>

      </div>
         

      {/* Footer */}
      <div className="rp-shoot-tmpl__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}