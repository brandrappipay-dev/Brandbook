import "./01_shootingCard.css";
// Imágenes
import shootingCollage from "../../../assets/imgs/RappiCard/Foto_Card_1.png";
import shootingPalette from "../../../assets/imgs/RappiCard/Paleta_Card_1.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton"


export default function ShootingCard() {
  return (
    <section className="rp-shoot-card" id="shooting-card">

      {/* Franja lateral */}
      <div className="rp-shoot-card__strip" />

      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-shoot-card__bg" />

      {/* HEADER */}
      <div className="rp-shoot-card__header">
        <div className="rp-shoot-card__pill">
          03 Marca RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-shoot-card__arrow-icon" />
      </div>

      <div className="rp-shoot-card__container">

        {/* Título Principal */}
        <h2 className="rp-shoot-card__title">Elementos visuales</h2>

        {/* Imagen del Collage (3 fotos) */}
        <div className="rp-shoot-card__image-wrapper">
          <img
            src={shootingCollage}
            alt="Shooting Personajes RappiCard"
            className="rp-shoot-card__collage"
          />
        </div>

        {/* Pie de foto CENTRADO (Paleta + Texto) */}
        <div className="rp-shoot-card__caption-col">
          {/* Paleta de colores */}
          <img
            src={shootingPalette}
            alt="Gama de color"
            className="rp-shoot-card__palette"
          />

          {/* Texto en mayúsculas */}
          <span className="rp-shoot-card__caption-text">
            GAMA DE COLOR DE SHOOT - PERSONAJES
          </span>
        </div>

      </div>
      <DownloadButton
        url="https://drive.google.com/drive/folders/1BKmZ2WNASS6XTxt4jQRF4MwI5ju2MW1e"
        theme="dark"
        className="rp-constr-download-btn"
      />

      {/* Footer */}
      <div className="rp-shoot-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}