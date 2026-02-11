import "./02_stickersAccount.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// TUS 4 STICKERS DE CUENTA (Naranjas)
import st1 from "../../../assets/imgs/RappiCuenta/Sticker_RC_1.png"; 
import st2 from "../../../assets/imgs/RappiCuenta/Sticker_RC_2.png";
import st3 from "../../../assets/imgs/RappiCuenta/Sticker_RC_3.png";
import st4 from "../../../assets/imgs/RappiCuenta/Sticker_RC_4.png";
import DownloadButton from "../../Shared/DownloadButton";

export default function StickersAccount() {
  return (
    <section className="rp-stick-acc" id="stickers-account">
      
      {/* Franja lateral */}
      <div className="rp-stick-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-stick-acc__bg" />

      {/* HEADER */}
      <div className="rp-stick-acc__header">
        <div className="rp-stick-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-stick-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-stick-acc__container">
        
        {/* Títulos Centrados */}
        <div className="rp-stick-acc__titles">
            <h2 className="rp-stick-acc__title">Sticker</h2>
            <p className="rp-stick-acc__desc">
                Para el uso en canales de difusión, comunicaciones creativas, 
                redes sociales y merch.
            </p>
        </div>

        {/* Fila de Stickers */}
        <div className="rp-stick-acc__row">
            <div className="rp-stick-acc__item"><img src={st1} alt="Sticker 1" /></div>
            <div className="rp-stick-acc__item"><img src={st2} alt="Sticker 2" /></div>
            <div className="rp-stick-acc__item"><img src={st3} alt="Sticker 3" /></div>
            <div className="rp-stick-acc__item"><img src={st4} alt="Sticker 4" /></div>
        </div>

      </div>
            <DownloadButton
                            url="https://drive.google.com/drive/folders/1GG39Ej_JZMzyDE-U1TBBpms-O-5NzMFo?usp=drive_link"
                            theme="light" 
                            className="rp-constr-download-btn"
                        />

      {/* Footer */}
      <div className="rp-stick-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}