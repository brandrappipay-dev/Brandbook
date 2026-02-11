import "./cobrandingDonts.css";
// IMÁGENES MONEYCON / VISA (Ajusta nombres)
import dontImg1 from "../../../assets/imgs/MarcaRappiPay/Cobrand_Dont_1.png"; 
import dontImg2 from "../../../assets/imgs/MarcaRappiPay/Cobrand_Dont_2.png";
import doImg1 from "../../../assets/imgs/MarcaRappiPay/Cobrand_Do_1.png"; 
import doImg2 from "../../../assets/imgs/MarcaRappiPay/Cobrand_Do_2.png";

export default function CobrandingDonts() {
  return (
    <section className="rpy_cob_section">
      <div className="rpy_cob_strip" />
      <div className="rpy_cob_tag">01 Marca RappiPay</div>

      <div className="rpy_cob_container">
        <h2 className="rpy_cob_title">Cobranding</h2>
        <h3 className="rpy_cob_subtitle">Do’s y Don’ts</h3>

        <div className="rpy_cob_grid">
          
          {/* DON'T */}
          <div className="rpy_cob_col">
            <div className="rpy_cob_badge rpy_cob_badge--dont">DON'T</div>
            <div className="rpy_cob_list">
              <div className="rpy_cob_item">
                <div className="rpy_cob_img-wrap"><img src={dontImg1} alt="Bad 1" /></div>
                <div className="rpy_cob_icon-x">✕</div>
              </div>
              <div className="rpy_cob_item">
                <div className="rpy_cob_img-wrap"><img src={dontImg2} alt="Bad 2" /></div>
                <div className="rpy_cob_icon-x">✕</div>
              </div>
            </div>
            <p className="rpy_cob_text">
                Siempre el cobrand arriba en la parte superior y nuestra marca siempre en la izquierda.
            </p>
          </div>

          {/* DO */}
          <div className="rpy_cob_col">
            <div className="rpy_cob_badge rpy_cob_badge--do">DO</div>
            <div className="rpy_cob_list">
              <div className="rpy_cob_item">
                <div className="rpy_cob_img-wrap"><img src={doImg1} alt="Good 1" /></div>
                <div className="rpy_cob_icon-check">✓</div>
              </div>
              <div className="rpy_cob_item">
                <div className="rpy_cob_img-wrap"><img src={doImg2} alt="Good 2" /></div>
                <div className="rpy_cob_icon-check">✓</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="rpy_cob_footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}