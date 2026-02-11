import "./visualLegalesScreens.css"; 
import arrowIcon from "../../../assets/imgs/Flecha.svg"; 

// Importa aquí tus 4 imágenes recortadas
import img1x1 from "../../../assets/imgs/MarcaRappiPay/Legales/Legal_1x1.png";
import img9x16 from "../../../assets/imgs/MarcaRappiPay/Legales/Legal_9x16.png";
import img4x5 from "../../../assets/imgs/MarcaRappiPay/Legales/Legal_4x5.png";
import img16x9 from "../../../assets/imgs/MarcaRappiPay/Legales/Legal_16x9.png";

export default function VisualLegalesScreens() {
  return (
    <section className="rp-leg-screens">
      {/* Globales */}
      <div className="rp-leg-screens__strip" />
      
      {/* Header */}
      <div className="rp-leg-screens__header">
        <div className="rp-leg-screens__pill-header">01 Marca RappiPay</div>
        <div className="rp-leg-screens__arrow-circle">
          <img src={arrowIcon} alt="Arrow" />
        </div>
      </div>

      <div className="rp-leg-screens__container">
        
        <h2 className="rp-leg-screens__title">Legales</h2>

        {/* Bloque de Texto Centrado */}
        <div className="rp-leg-screens__center-block">
            <h3 className="rp-leg-screens__subtitle">
                Aplicación en distintos formatos
            </h3>
            <p className="rp-leg-screens__desc">
                Según los requerimientos de cada entidad, cada sello legal debe ser legible en cada uno de los formatos.<br />
                La medida en cada formato es tomada en referencia al sello "Vigilado SFC".
            </p>
        </div>

        {/* Grid de 4 Formatos */}
        <div className="rp-leg-screens__grid">
          
          {/* FORMATO 1:1 */}
          <div className="rp-leg-screens__item">
            <span className="rp-leg-screens__format-name">Formato 1:1</span>
            <div className="rp-leg-screens__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rp-leg-screens__img-container">
                <img src={img1x1} alt="Formato 1:1" className="rp-leg-screens__img" />
            </div>
          </div>

          {/* FORMATO 9:16 */}
          <div className="rp-leg-screens__item">
            <span className="rp-leg-screens__format-name">Formato 9:16</span>
            <div className="rp-leg-screens__dim-pill">Al: &nbsp; 260 px</div>
            <div className="rp-leg-screens__img-container">
                <img src={img9x16} alt="Formato 9:16" className="rp-leg-screens__img" />
            </div>
          </div>

          {/* FORMATO 4:5 */}
          <div className="rp-leg-screens__item">
            <span className="rp-leg-screens__format-name">Formato 4:5</span>
            <div className="rp-leg-screens__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rp-leg-screens__img-container">
                <img src={img4x5} alt="Formato 4:5" className="rp-leg-screens__img" />
            </div>
          </div>

          {/* FORMATO 16:9 */}
          <div className="rp-leg-screens__item">
            <span className="rp-leg-screens__format-name">Formato 16:9</span>
            <div className="rp-leg-screens__dim-pill">Al: &nbsp; 205 px</div>
            <div className="rp-leg-screens__img-container">
                <img src={img16x9} alt="Formato 16:9" className="rp-leg-screens__img" />
            </div>
          </div>

        </div>

      </div>

      <div className="rp-leg-screens__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}