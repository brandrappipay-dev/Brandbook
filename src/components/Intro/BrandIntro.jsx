import "./brandIntro.css";
import AnimatedTrazo from "./AnimatedTrazo"; // El componente que creamos arriba
import Logostyle from "../../assets/imgs/MarcaRappiPay/Icono_Web.png"; 

export default function BrandIntro({
  onStart,
  title = "Brand\nBook",
  subtitle = "Brand Style Guide RappiPay",
  cta = "Comenzar",
  sealSrc = Logostyle, 
  showCta = true 
}) {
  return (
    <section className="rp-intro" id="brand-intro-top">
      <div className="rp-intro__frame" />

      {/* Reemplazamos el div/img por el componente animado */}
      <div className="rp-intro__shape" aria-hidden="true">
        <AnimatedTrazo className="rp-intro__shapeSvg" />
      </div>

      <div className="rp-intro__seal" aria-hidden="true">
        {sealSrc && <img className="rp-intro__sealImg" src={sealSrc} alt="Sello" />}
      </div>

      <div className="rp-intro__content">
        <h1 className="rp-intro__title">
          {title.split("\n").map((line, i) => (
            <span key={i} className="rp-intro__titleLine">{line}</span>
          ))}
        </h1>

        {showCta && (
          <button className="rp-intro__cta" type="button" onClick={onStart}>
            {cta}
          </button>
        )}
      </div>

      <p className="rp-intro__subtitle">{subtitle}</p>
    </section>
  );
}