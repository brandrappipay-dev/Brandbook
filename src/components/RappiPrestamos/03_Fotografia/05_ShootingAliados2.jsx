import "./01_shootingPrestamo.css";

// IMÁGENES SEPARADAS
import shootingCollage from "../../../assets/imgs/RappiPrestamos/Collage_Prestamos_4.png";
import paletteImg from "../../../assets/imgs/RappiPrestamos/Paleta_Prestamos_4.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function ShootingAliados2() {
    return (
        <section className="rp-shooting-prestamo" id="shooting-prestamo">

            {/* Franja lateral */}
            <div className="rp-shooting-prestamo__strip" />

            {/* Fondo Sombra */}
            <img src={bgShadow} alt="" className="rp-shooting-prestamo__bg" />

            {/* HEADER */}
            <div className="rp-shooting-prestamo__header">
                <div className="rp-shooting-prestamo__pill">
                    05 Producto RappiPréstamo
                </div>
                <img src={arrowWhite} alt="Arrow" className="rp-shooting-prestamo__arrow-icon" />
            </div>

            <div className="rp-shooting-prestamo__container">

                {/* Título Principal */}
                <h2 className="rp-shooting-prestamo__title">Elementos visuales</h2>

                {/* Subtítulo centrado */}
                <h3 className="rp-shooting-prestamo__subtitle">SHOOTING PERSONAS</h3>

                {/* 1. IMAGEN COLLAGE */}
                <div className="rp-shooting-prestamo__collage-wrapper">
                    <img
                        src={shootingCollage}
                        alt="Shooting Collage RappiPréstamo"
                        className="rp-shooting-img"
                    />
                </div>

                {/* 2. FILA PALETA DE COLOR (Separada) */}
                <div className="rp-shooting-prestamo__palette-row">
                    <span className="rp-prestamos-palette-label">PALETA DE COLOR</span>

                    {/* Barra de colores */}
                    <div className="rp-palette-img-wrapper">
                        <img
                            src={paletteImg}
                            alt="Barra de Paleta de Color"
                            className="rp-palette-img"
                        />
                    </div>
                </div>


            </div>
            <DownloadButton
                url={"https://drive.google.com/drive/folders/1OIqI3SLuWpONRLfG3lv6PChx5IHDWmWP"}
                theme="dark"
                className="rp-constr-download-btn"
            />
            {/* Footer */}
            <div className="rp-shooting-prestamo__footer">
                <span>Brand Style Guide RappiPay</span>
                <span>05</span>
            </div>
        </section>
    );
}