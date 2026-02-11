import "./02_mockupsPJ.css";
// Imagen con los 3 dispositivos juntos (Collage)
import mockupsCollage from "../../../assets/imgs/RC_Empresas/Mockups_PJ.png"; 

// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

export default function MockupsPJ() {
  return (
    <section className="rc-pj-mockups" id="pj-mockups">
      
      {/* Franja lateral */}
      <div className="rc-pj-mockups__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-mockups__bg" />
      
      {/* HEADER */}
      <div className="rc-pj-mockups__header">
        <div className="rc-pj-mockups__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-mockups__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-mockups__container">
        
        {/* Título de Sección */}
        <h2 className="rc-pj-mockups__title">Elementos visuales</h2>

        {/* Subtítulo MOCKUPS centrado */}
        <h3 className="rc-pj-mockups__subtitle">M O C K U P S</h3>

        {/* Imagen Collage */}
        <div className="rc-pj-mockups__image-wrapper">
          <img 
            src={mockupsCollage} 
            alt="Mockups RappiCuenta Empresas" 
            className="rc-pj-mockups__img" 
          />
        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-mockups__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}