import "./02_shootingContextCard.css";
// Imágenes (Nombres sugeridos)
import contextCollage from "../../../assets/imgs/RappiCard/Foto_Card_2.png";
import contextPalette from "../../../assets/imgs/RappiCard/Paleta_Card_2.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function ShootingContextCard() {
  return (
    <section className="rp-shoot-ctx" id="shooting-context-card">

      {/* Franja lateral */}
      <div className="rp-shoot-ctx__strip" />

      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-shoot-ctx__bg" />

      {/* HEADER */}
      <div className="rp-shoot-ctx__header">
        <div className="rp-shoot-ctx__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-shoot-ctx__arrow-icon" />
      </div>

      <div className="rp-shoot-ctx__container">

        {/* Título Principal */}
        <h2 className="rp-shoot-ctx__title">Elementos visuales</h2>

        {/* Imagen del Collage (Contexto) */}
        <div className="rp-shoot-ctx__image-wrapper">
          <img
            src={contextCollage}
            alt="Shooting Contexto RappiCard"
            className="rp-shoot-ctx__collage"
          />
        </div>

        {/* Pie de foto CENTRADO (Paleta + Texto) */}
        <div className="rp-shoot-ctx__caption-col">
          {/* Paleta de colores */}
          <img
            src={contextPalette}
            alt="Gama de color contexto"
            className="rp-shoot-ctx__palette"
          />

          {/* Texto en mayúsculas */}
          <span className="rp-shoot-ctx__caption-text">
            GAMA DE COLOR DE SHOOT - CONTEXTO
          </span>
        </div>

      </div>
      <DownloadButton
        url="https://drive.google.com/drive/folders/1BKmZ2WNASS6XTxt4jQRF4MwI5ju2MW1e"
        theme="dark"
        className="rp-constr-download-btn"
      />

      {/* Footer */}
      <div className="rp-shoot-ctx__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}