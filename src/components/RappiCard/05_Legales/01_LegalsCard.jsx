import "./01_legalsCard.css";

import legalesDiagram from "../../../assets/imgs/RappiCard/Legales_Card.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function LegalsCard() {
  return (
    <section className="rp-leg-card" id="legals-card">

      {/* Franja lateral */}
      <div className="rp-leg-card__strip" />

      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-leg-card__bg" />

      {/* HEADER */}
      <div className="rp-leg-card__header">
        <div className="rp-leg-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-leg-card__arrow-icon" />
      </div>

      <div className="rp-leg-card__container">

        <h2 className="rp-leg-card__title">Legales</h2>

        <div className="rp-leg-card__grid">

          {/* --- COLUMNA IZQUIERDA (TEXTO) --- */}
          <div className="rp-leg-card__left">

            <p className="rp-leg-card__intro">
              Al ser una entidad vigilada por los organismos regulatorios del gobierno
              debemos cumplir algunas reglas básicas así de esta forma esta respaldados
              por el aval del departamento de legal de RappiPay.
            </p>

            <p className="rp-leg-card__intro">
              La diagramación estándar para las piezas donde esté nuestro producto
              RappiCard debe tener:
            </p>

            {/* Lista con divisores */}
            <hr className="rp-leg-card__divider" />
            <p className="rp-leg-card__list-item">
              El sello de Vigilado SFC de manera vertical al lado inferior izquierdo.
            </p>

            <hr className="rp-leg-card__divider" />
            <p className="rp-leg-card__list-item">
              El sello de RappiCard de manera horizontal en la esquina inferior izquierda.
            </p>

            <hr className="rp-leg-card__divider" />
            <p className="rp-leg-card__list-item">
              La entidad Banco Davivienda S.A. irá en el centro de la pieza al lado
              derecho de manera vertical.
            </p>

          </div>

          {/* --- COLUMNA DERECHA (IMAGEN TÉCNICA) --- */}
          <div className="rp-leg-card__right">
            <img
              src={legalesDiagram}
              className="rp-leg-card__img"
              alt="Diagrama de legales RappiCard"
            />
          </div>

        </div>

      </div>
      <DownloadButton
        url="https://drive.google.com/drive/folders/1n3ObiIhc1HG4j3hyx7O9nLdFhcUEeZYB"
        theme="dark"
        className="rp-constr-download-btn"
      />

      {/* Footer */}
      <div className="rp-leg-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}