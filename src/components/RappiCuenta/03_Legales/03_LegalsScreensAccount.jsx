import "./03_legalsScreensAccount.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// Imágenes de los formatos (Asegúrate de tenerlas en tu carpeta RappiCuenta)
import img1x1 from "../../../assets/imgs/RappiCuenta/Legal_1x1_RC.png";
import img9x16 from "../../../assets/imgs/RappiCuenta/Legal_9x16_RC.png";
import img4x5 from "../../../assets/imgs/RappiCuenta/Legal_4x5_RC.png";
import img16x9 from "../../../assets/imgs/RappiCuenta/Legal_16x9_RC.png";

export default function LegalsScreensAccount() {
  return (
    <section className="rp-scr-acc" id="legals-screens-account">
      
      {/* Franja lateral */}
      <div className="rp-scr-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-scr-acc__bg" />

      {/* HEADER */}
      <div className="rp-scr-acc__header">
        <div className="rp-scr-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-scr-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-scr-acc__container">
        
        {/* Título Pequeño */}
        <h2 className="rp-scr-acc__title">Legales</h2>

        {/* Bloque de Texto Centrado */}
        <div className="rp-scr-acc__center-block">
            <h3 className="rp-scr-acc__subtitle">
                Aplicación en distintos formatos
            </h3>
            <p className="rp-scr-acc__desc">
                Según los requerimientos de cada entidad, cada sello legal debe ser legible en cada uno de los formatos.<br />
                La medida en cada formato es tomada en referencia al sello "Vigilado SFC".
            </p>
        </div>

        {/* Grid de 4 Formatos */}
        <div className="rp-scr-acc__grid">
          
          {/* FORMATO 1:1 */}
          <div className="rp-scr-acc__item">
            <span className="rp-scr-acc__format-name">Formato 1:1</span>
            <div className="rp-scr-acc__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rp-scr-acc__img-container">
                <img src={img1x1} alt="Formato 1:1" className="rp-scr-acc__img" />
            </div>
          </div>

          {/* FORMATO 9:16 */}
          <div className="rp-scr-acc__item">
            <span className="rp-scr-acc__format-name">Formato 9:16</span>
            <div className="rp-scr-acc__dim-pill">Al: &nbsp; 260 px</div>
            <div className="rp-scr-acc__img-container">
                <img src={img9x16} alt="Formato 9:16" className="rp-scr-acc__img" />
            </div>
          </div>

          {/* FORMATO 4:5 */}
          <div className="rp-scr-acc__item">
            <span className="rp-scr-acc__format-name">Formato 4:5</span>
            <div className="rp-scr-acc__dim-pill">Al: &nbsp; 180 px</div>
            <div className="rp-scr-acc__img-container">
                <img src={img4x5} alt="Formato 4:5" className="rp-scr-acc__img" />
            </div>
          </div>

          {/* FORMATO 16:9 */}
          <div className="rp-scr-acc__item rp-scr-acc__item--wide">
            <span className="rp-scr-acc__format-name">Formato 16:9</span>
            <div className="rp-scr-acc__dim-pill">Al: &nbsp; 205 px</div>
            <div className="rp-scr-acc__img-container">
                <img src={img16x9} alt="Formato 16:9" className="rp-scr-acc__img" />
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-scr-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}