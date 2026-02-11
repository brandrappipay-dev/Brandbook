import "./01_legalsPJ.css";
// Imagen Diagrama de Legales Empresas
import legalesDiagram from "../../../assets/imgs/RC_Empresas/Legales_PJ_1.png";

// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function LegalsPJ() {
  return (
    <section className="rc-pj-leg" id="pj-legals">

      {/* Franja lateral */}
      <div className="rc-pj-leg__strip" />

      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-leg__bg" />

      {/* HEADER */}
      <div className="rc-pj-leg__header">
        <div className="rc-pj-leg__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-leg__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-leg__container">

        {/* Título de Sección */}
        <h2 className="rc-pj-leg__title">Legales</h2>

        <div className="rc-pj-leg__grid">

          {/* COLUMNA IZQUIERDA: Texto */}
          <div className="rc-pj-leg__left">

            <p className="rc-pj-leg__intro">
              Al ser una entidad vigilada por los organismos regulatorios del gobierno
              debemos cumplir algunas reglas básicas así de esta forma esta respaldados
              por el aval del departamento de legal de RappiPay Compañía de Financiamiento S.A.
            </p>

            <p className="rc-pj-leg__intro">
              La diagramación estándar para las piezas donde esté nuestro producto
              RappiCuenta debe tener:
            </p>

            {/* LISTA CON DIVISORES */}
            <div className="rc-pj-leg__list">
              <hr className="rc-pj-leg__divider" />
              <p className="rc-pj-leg__item">
                El sello de Vigilado SFC de manera vertical al lado inferior izquierdo.
              </p>

              <hr className="rc-pj-leg__divider" />
              <p className="rc-pj-leg__item">
                El logo de RappiPay de manera horizontal en la esquina inferior izquierda.
              </p>

              <hr className="rc-pj-leg__divider" />
              <p className="rc-pj-leg__item">
                La entidad RappiPay CF S.A. de manera vertical en la parte inferior derecha.
              </p>

              <hr className="rc-pj-leg__divider" />
              <p className="rc-pj-leg__item">
                Fogafín de manera horizontal en la esquina inferior derecha.
              </p>
            </div>

          </div>

          {/* COLUMNA DERECHA: Imagen Técnica */}
          <div className="rc-pj-leg__right">
            <img
              src={legalesDiagram}
              alt="Diagrama de Legales RappiCuenta Empresas"
              className="rc-pj-leg__img"
            />
          </div>

        </div>

      </div>
      <DownloadButton
        url="https://drive.google.com/drive/folders/1dWtuy8EXxl-FNuGcjrXmeEd2GBLsdv-h"
        theme="light"
        className="rp-logorc-download-btn"
      />


      {/* Footer */}
      <div className="rc-pj-leg__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}