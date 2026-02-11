import "./03_paletteDosDontsCard.css";
// Imágenes (Ejemplos de uso de color)
import dontImg1 from "../../../assets/imgs/RappiCard/FT_Dont_1.png";
import dontImg2 from "../../../assets/imgs/RappiCard/FT_Dont_2.png";
import doImg1 from "../../../assets/imgs/RappiCard/FT_Do_1.png";
import doImg2 from "../../../assets/imgs/RappiCard/FT_Do_2.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function PaletteDosDontsCard() {
    return (
        <section className="rp-pal-dd-card" id="palette-dosdonts-card">

            {/* Franja lateral */}
            <div className="rp-pal-dd-card__strip" />

            {/* Fondo Sombra */}
            <img src={bgShadow} alt="" className="rp-pal-dd-card__bg" />

            {/* HEADER */}
            <div className="rp-pal-dd-card__header">
                <div className="rp-pal-dd-card__pill">
                    03 Marca RappiCard
                </div>
                <img src={arrowWhite} alt="Arrow" className="rp-pal-dd-card__arrow-icon" />
            </div>

            <div className="rp-pal-dd-card__container">

                {/* Títulos */}
                <h2 className="rp-pal-dd-card__title">Paleta de color</h2>
                <h3 className="rp-pal-dd-card__subtitle">Do’s y Don’ts</h3>

                {/* --- GRID DE COMPARACIÓN --- */}
                <div className="rp-pal-dd-card__grid">

                    {/* COLUMNA IZQUIERDA (DON'T) */}
                    <div className="rp-pal-dd-card__col">
                        <span className="rp-badge-rc rp-badge-rc--dont">DON'T</span>

                        <div className="rp-pal-dd-card__list">
                            {/* Item 1 */}
                            <div className="rp-pal-dd-card__item">
                                <img src={dontImg1} alt="Uso incorrecto color" className="rp-pal-img" />
                                <div className="rp-icon-indicator rp-icon-cross">✕</div>
                            </div>
                            {/* Item 2 */}
                            <div className="rp-pal-dd-card__item">
                                <img src={dontImg2} alt="Uso incorrecto color" className="rp-pal-img" />
                                <div className="rp-icon-indicator rp-icon-cross">✕</div>
                            </div>
                        </div>
                    </div>

                    {/* COLUMNA DERECHA (DO) */}
                    <div className="rp-pal-dd-card__col">
                        <span className="rp-badge-rc rp-badge-rc--do">DO</span>

                        <div className="rp-pal-dd-card__list">
                            {/* Item 1 */}
                            <div className="rp-pal-dd-card__item">
                                <img src={doImg1} alt="Uso correcto color" className="rp-pal-img" />
                                <div className="rp-icon-indicator rp-icon-check">✓</div>
                            </div>
                            {/* Item 2 */}
                            <div className="rp-pal-dd-card__item">
                                <img src={doImg2} alt="Uso correcto color" className="rp-pal-img" />
                                <div className="rp-icon-indicator rp-icon-check">✓</div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

            {/* Footer */}
            <div className="rp-pal-dd-card__footer">
                <span>Brand Style Guide RappiPay</span>
                <span>03</span>
            </div>
        </section>
    );
}   