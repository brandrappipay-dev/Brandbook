import "./01_legalesPrestamo.css";


import legalesDiagram from "../../../assets/imgs/RappiPrestamos/Legales_Aliados.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function LegalsPrestamo() {
  return (
    <section className="rp-leg-prestamo" id="legals-prestamo">

      {/* Franja lateral */}
      <div className="rp-leg-prestamo__strip" />

      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-leg-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-leg-prestamo__header">
        <div className="rp-leg-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-leg-prestamo__arrow-icon" />
      </div>

      <div className="rp-leg-prestamo__container">

        <h2 className="rp-leg-prestamo__title">Legales</h2>

        <div className="rp-leg-prestamo__grid">

          {/* --- COLUMNA IZQUIERDA (TEXTO) --- */}
          <div className="rp-leg-prestamo__left">

            <p className="rp-leg-prestamo__intro">
              Al ser una entidad vigilada por los organismos regulatorios del gobierno
              debemos cumplir algunas reglas básicas así de esta forma estar respaldados
              por el aval del departamento de legal de RappiPay Compañía de Financiamiento S.A.
            </p>

            <p className="rp-leg-prestamo__intro">
              La diagramación estándar para las piezas donde esté nuestro producto
              RappiPréstamo debe tener:
            </p>

            {/* Lista con divisores */}
            <hr className="rp-leg-prestamo__divider" />
            <p className="rp-leg-prestamo__list-item">
              El sello de Vigilado SFC de manera vertical al lado inferior izquierdo.
            </p>

            <hr className="rp-leg-prestamo__divider" />
            <p className="rp-leg-prestamo__list-item">
              El logo de RappiPay de manera horizontal en la esquina inferior izquierda.
            </p>

            <hr className="rp-leg-prestamo__divider" />
            <p className="rp-leg-prestamo__list-item">
              La entidad RappiPay CF S.A. de manera vertical en la parte inferior derecha.
            </p>

          </div>

          {/* --- COLUMNA DERECHA (IMAGEN TÉCNICA) --- */}
          <div className="rp-leg-prestamo__right">
            <img
              src={legalesDiagram}
              className="rp-leg-prestamo__img"
              alt="Diagrama de legales RappiPréstamo"
            />
          </div>

        </div>

      </div>
      
      {/* Botón de descarga */}
      <DownloadButton
        url="https://drive.google.com/drive/folders/1cvZEgGy0A6fast5RQRD8UXZIuAxm5Itk"
        theme="dark"
        className="rp-constr-download-btn"
      />

      {/* Footer */}
      <div className="rp-leg-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}