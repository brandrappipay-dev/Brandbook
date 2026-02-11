import "./02_stickersCard.css";
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// TUS 4 STICKERS DE CARD (Negros)
import st1 from "../../../assets/imgs/RappiCard/Sticker_Card_1.png";
import st2 from "../../../assets/imgs/RappiCard/Sticker_Card_2.png";
import st3 from "../../../assets/imgs/RappiCard/Sticker_Card_3.png";
import st4 from "../../../assets/imgs/RappiCard/Sticker_Card_4.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function StickersCard() {
    return (
        <section className="rc-stick-card" id="stickers-card">

            {/* Franja lateral */}
            <div className="rc-stick-card__strip" />

            {/* Fondo Sombra */}
            <img src={bgShadow} alt="" className="rc-stick-card__bg" />

            {/* HEADER */}
            <div className="rc-stick-card__header">
                <div className="rc-stick-card__pill">
                    03 Marca RappiCard
                </div>
                <img src={arrowWhite} alt="Arrow" className="rc-stick-card__arrow" />
            </div>

            <div className="rc-stick-card__container">

                {/* Títulos Centrados */}
                <div className="rc-stick-card__titles">
                    <h2 className="rc-stick-card__title">Sticker</h2>
                    <p className="rc-stick-card__desc">
                        Para el uso en canales de difusión, comunicaciones creativas,
                        redes sociales y merch.
                    </p>
                </div>

                {/* Fila de Stickers */}
                <div className="rc-stick-card__row">
                    <div className="rc-stick-card__item"><img src={st1} alt="Sticker Card 1" /></div>
                    <div className="rc-stick-card__item"><img src={st2} alt="Sticker Card 2" /></div>
                    <div className="rc-stick-card__item"><img src={st3} alt="Sticker Card 3" /></div>
                    <div className="rc-stick-card__item"><img src={st4} alt="Sticker Card 4" /></div>
                </div>

            </div>
            <DownloadButton
                url="https://drive.google.com/drive/folders/1V7CoqOf-ZXIuKPH8NVJ2GNghwtKHtbcO"
                theme="dark"
                className="rp-constr-download-btn"
            />


            {/* Footer */}
            <div className="rc-stick-card__footer">
                <span>Brand Style Guide RappiPay</span>
                <span>03</span>
            </div>
        </section>
    );
}