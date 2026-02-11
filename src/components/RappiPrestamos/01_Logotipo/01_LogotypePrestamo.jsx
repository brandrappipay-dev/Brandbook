import "./01_logoConstructionPrestamo.css";

// IMÁGENES (Tus logos ya con fondo)
import constrGrid from "../../../assets/imgs/RappiPrestamos/LogoPrestamos.png"; 
import constrPos from "../../../assets/imgs/RappiPrestamos/Logo_Positive.png"; // Tu imagen con fondo blanco
import constrNeg from "../../../assets/imgs/RappiPrestamos/Logo_Negative.png"; // Tu imagen con fondo negro

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function LogotypePrestamo() {
  return (
    <section className="rp-constr-prestamo" id="logo-construction-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-constr-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-constr-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-constr-prestamo__header">
        <div className="rp-constr-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-constr-prestamo__arrow-icon" />
      </div>

      <div className="rp-constr-prestamo__container">
        
        {/* Título pequeño sección */}
        <h4 className="rp-constr-prestamo__section-title">Logotipo</h4>

        {/* --- BLOQUE SUPERIOR --- */}
        <div className="rp-constr-prestamo__top-row">
          
          {/* Texto Izquierda */}
          <div className="rp-constr-prestamo__text-col">
            <h2 className="rp-constr-prestamo__main-title">
              Construcción, área segura y aplicación RappiPréstamo
            </h2>
            <p className="rp-constr-prestamo__desc">
              Al momento de utilizar nuestro logotipo es importante establecer un
              respeto por el área segura, la legibilidad y el medio donde vamos a
              usarlo, ya sea digital e impreso.
            </p>
          </div>

          {/* Imagen del Grid (Derecha) */}
          <div className="rp-constr-prestamo__img-col">
            <img 
              src={constrGrid} 
              alt="Grid de construcción RappiPréstamo" 
              className="rp-grid-img-prestamo" 
            />
          </div>

        </div>

        {/* --- DIVIDER --- */}
        <div className="rp-constr-prestamo__divider">
          <span className="rp-divider-text-prestamo">Aplicación Correcta</span>
          <div className="rp-divider-line-prestamo" />
        </div>

        {/* --- BLOQUE INFERIOR (3 COLUMNAS) --- */}
        <div className="rp-constr-prestamo__bottom-row">
          
          {/* Columna 1: Positivo (Tu imagen con fondo blanco) */}
          <div className="rp-logo-item-prestamo">
            <span className="rp-logo-label-prestamo">POSITIVO</span>
            {/* CAMBIO: Quitamos la clase --light */}
            <div className="rp-logo-box-prestamo">
              <img src={constrPos} alt="Logo Positivo" />
            </div>
          </div>

          {/* Columna 2: Negativo (Tu imagen con fondo negro) */}
          <div className="rp-logo-item-prestamo">
            <span className="rp-logo-label-prestamo">NEGATIVO</span>
            {/* CAMBIO: Quitamos la clase --dark */}
            <div className="rp-logo-box-prestamo">
              <img src={constrNeg} alt="Logo Negativo" />
            </div>
          </div>

          {/* Columna 3: Texto Legal */}
          <div className="rp-constr-prestamo__legal">
            <p>
              Nuestro logotipo solamente podrá usarse en positivo y negativo, y cambiará
              dependiendo el formato en donde pueda ser usado, cualquier otra forma
              no será válida y no se podrá aplicar color para resaltar la marca.
            </p>
          </div>

        </div>

      </div>

      {/* Botón de descarga */}
      <DownloadButton
          url="https://drive.google.com/drive/folders/1cvZEgGy0A6fast5RQRD8UXZIuAxm5Itk"
          theme="dark" 
          className="rp-constr-download-btn"
      />

      <div className="rp-constr-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}