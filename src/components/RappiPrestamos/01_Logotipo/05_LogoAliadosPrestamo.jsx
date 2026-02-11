import "./05_logoAliadosPrestamo.css";

// IMÁGENES ALIADOS (Asegúrate de tener estos assets)
import constrGrid from "../../../assets/imgs/RappiPrestamos/LogoAliados.png"; 
import constrPos from "../../../assets/imgs/RappiPrestamos/Logo_Aliados_Positivo.png"; // Logo negro fondo blanco
import constrNeg from "../../../assets/imgs/RappiPrestamos/Logo_Aliados_Negativo.png"; // Logo blanco fondo negro

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function LogoAliadosPrestamo() {
  return (
    <section className="rp-constr-aliados" id="logo-aliados-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-constr-aliados__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-constr-aliados__bg" />

      {/* HEADER */}
      <div className="rp-constr-aliados__header">
        <div className="rp-constr-aliados__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-constr-aliados__arrow-icon" />
      </div>

      <div className="rp-constr-aliados__container">
        
        {/* Título pequeño sección */}
        <h4 className="rp-constr-aliados__section-title">Logotipo</h4>

        {/* --- BLOQUE SUPERIOR --- */}
        <div className="rp-constr-aliados__top-row">
          
          {/* Texto Izquierda */}
          <div className="rp-constr-aliados__text-col">
            <h2 className="rp-constr-aliados__main-title">
              Construcción, área segura y aplicación RappiPréstamo Aliados
            </h2>
            <p className="rp-constr-aliados__desc">
              Al momento de utilizar nuestro logotipo es importante establecer un
              respeto por el área segura, la legibilidad y el medio donde vamos a
              usarlo, ya sea digital e impreso.
            </p>
          </div>

          {/* Imagen del Grid (Derecha) */}
          <div className="rp-constr-aliados__img-col">
            <img 
              src={constrGrid} 
              alt="Grid de construcción RappiPréstamo Aliados" 
              className="rp-grid-img-aliados" 
            />
          </div>

        </div>

        {/* --- DIVIDER --- */}
        <div className="rp-constr-aliados__divider">
          <span className="rp-divider-text-aliados">Aplicación Correcta</span>
          <div className="rp-divider-line-aliados" />
        </div>

        {/* --- BLOQUE INFERIOR (3 COLUMNAS) --- */}
        <div className="rp-constr-aliados__bottom-row">
          
          {/* Columna 1: Positivo (Imagen con fondo blanco) */}
          <div className="rp-logo-item-aliados">
            <span className="rp-logo-label-aliados">POSITIVO</span>
            <div className="rp-logo-box-aliados">
              <img src={constrPos} alt="Logo Aliados Positivo" />
            </div>
          </div>

          {/* Columna 2: Negativo (Imagen con fondo negro) */}
          <div className="rp-logo-item-aliados">
            <span className="rp-logo-label-aliados">NEGATIVO</span>
            <div className="rp-logo-box-aliados">
              <img src={constrNeg} alt="Logo Aliados Negativo" />
            </div>
          </div>

          {/* Columna 3: Texto Legal */}
          <div className="rp-constr-aliados__legal">
            <p>
              Nuestro logotipo solamente podrá usarse en positivo y negativo, y cambiará
              dependiendo el formato en donde pueda ser usado, cualquier otra forma
              no será válida y no se podrá aplicar color para resaltar la marca.
            </p>
          </div>

        </div>

      </div>

      {/* Botón de descarga (Ajustar link si es necesario) */}
      <DownloadButton
          url="https://drive.google.com/drive/folders/1cvZEgGy0A6fast5RQRD8UXZIuAxm5Itk"
          theme="dark" 
          className="rp-constr-download-btn"
      />

      <div className="rp-constr-aliados__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}