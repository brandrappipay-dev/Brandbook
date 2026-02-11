import "./05_cobrandingDosDontsAccount.css";
import cobrandDont from "../../../assets/imgs/RappiCuenta/Cobrand_Dont_Acc.png";
import cobrandDo from "../../../assets/imgs/RappiCuenta/Cobrand_Do_Acc.png";
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function CobrandingDosDontsAccount() {
  return (
    <section className="rpcob-dd-acc" id="cobranding-dosdonts-account">
      
      <div className="rpcob-dd-acc__strip" />
      <img src={bgShadow} alt="" className="rpcob-dd-acc__bg" />

      <div className="rpcob-dd-acc__header">
        <div className="rpcob-dd-acc__pill">02 Producto RappiCuenta</div>
        <div className="rpcob-dd-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rpcob-dd-acc__container">
        <h2 className="rpcob-dd-acc__title">Cobranding</h2>
        <h3 className="rpcob-dd-acc__subtitle">Do’s y Don’ts</h3>

        <div className="rpcob-dd-acc__grid">
          
          {/* BLOQUE IZQUIERDO (DON'T) */}
          <div className="rpcob-dd-acc__row">
            <div className="rpcob-dd-acc__img-wrap">
                <img src={cobrandDont} alt="Uso incorrecto cobranding" />
            </div>
            
            <div className="rpcob-dd-acc__info-col">
                <span className="rpcob-dd-acc__badge rpcob-dd-acc__badge--dont">DON'T</span>
                <div className="rpcob-dd-acc__indicator rpcob-dd-acc__indicator--cross">X</div>
                <p className="rpcob-dd-acc__reason">
                    Nunca nuestro logo a la derecha
                </p>
            </div>
          </div>

          {/* BLOQUE DERECHO (DO) */}
          <div className="rpcob-dd-acc__row">
            <div className="rpcob-dd-acc__img-wrap">
                <img src={cobrandDo} alt="Uso correcto cobranding" />
            </div>
            
            <div className="rpcob-dd-acc__info-col">
                <span className="rpcob-dd-acc__badge rpcob-dd-acc__badge--do">DO</span>
                <div className="rpcob-dd-acc__indicator rpcob-dd-acc__indicator--check">✓</div>
            </div>
          </div>

        </div>
      </div>

      <div className="rpcob-dd-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}