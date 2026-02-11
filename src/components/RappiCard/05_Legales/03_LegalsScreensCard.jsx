import "./03_legalsScreensCard.css";
// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// Imágenes de los formatos (Nombres proporcionados)
import img1x1 from "../../../assets/imgs/RappiCard/Legal_1x1_Card.png";
import img9x16 from "../../../assets/imgs/RappiCard/Legal_9x16_Card.png";
import img4x5 from "../../../assets/imgs/RappiCard/Legal_4x5_Card.png";
import img16x9 from "../../../assets/imgs/RappiCard/Legal_16x9_Card.png";

export default function LegalsScreensCard() {
  return (
    <section className="rp-scr-card" id="legals-screens-card">
      
      {/* Franja lateral */}
      <div className="rp-scr-card__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-scr-card__bg" />

      {/* HEADER */}
      <div className="rp-scr-card__header">
        <div className="rp-scr-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-scr-card__arrow-icon" />
      </div>

      <div className="rp-scr-card__container">
        
        {/* Título Pequeño */}
        <h2 className="rp-scr-card__title">Legales</h2>

        {/* Bloque de Texto Centrado */}
        <div className="rp-scr-card__center-block">
            <h3 className="rp-scr-card__subtitle">
                Aplicación en distintos formatos
            </h3>
            <p className="rp-scr-card__desc">
                Según los requerimientos de cada entidad, cada sello legal debe ser legible en cada uno de los formatos.<br />
                La medida en cada formato es tomada en referencia al sello "Vigilado SFC".
            </p>
        </div>

        {/* Grid de 4 Formatos */}
        <div className="rp-scr-card__grid">
          
          {/* FORMATO 1:1 */}
          <div className="rp-scr-card__item">
            <span className="rp-scr-card__format-name">Formato 1:1</span>
            <div className="rp-scr-card__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rp-scr-card__img-container">
                <img src={img1x1} alt="Formato 1:1" className="rp-scr-card__img" />
            </div>
          </div>

          {/* FORMATO 9:16 */}
          <div className="rp-scr-card__item">
            <span className="rp-scr-card__format-name">Formato 9:16</span>
            <div className="rp-scr-card__dim-pill">Al: &nbsp; 260 px</div>
            <div className="rp-scr-card__img-container">
                <img src={img9x16} alt="Formato 9:16" className="rp-scr-card__img" />
            </div>
          </div>

          {/* FORMATO 4:5 */}
          <div className="rp-scr-card__item">
            <span className="rp-scr-card__format-name">Formato 4:5</span>
            <div className="rp-scr-card__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rp-scr-card__img-container">
                <img src={img4x5} alt="Formato 4:5" className="rp-scr-card__img" />
            </div>
          </div>

          {/* FORMATO 16:9 */}
          <div className="rp-scr-card__item rp-scr-card__item--wide">
            <span className="rp-scr-card__format-name">Formato 16:9</span>
            <div className="rp-scr-card__dim-pill">Al: &nbsp; 205 px</div>
            <div className="rp-scr-card__img-container">
                <img src={img16x9} alt="Formato 16:9" className="rp-scr-card__img" />
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-scr-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}