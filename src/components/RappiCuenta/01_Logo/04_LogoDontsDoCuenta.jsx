import "./04_logoDontsDoCuenta.css";
import logoDont from "../../../assets/imgs/RappiCuenta/Logo_Dont_Acc.png";
import logoDo from "../../../assets/imgs/RappiCuenta/Logo_Do_Acc.png";
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoDontsDoCuenta() {
  return (
    <section className="rp-logo-dd-acc" id="logo-dontsdo-cuenta">
      <div className="rp-logo-dd-acc__strip" />
      <img src={bgShadow} alt="" className="rp-logo-dd-acc__bg" />

      <div className="rp-logo-dd-acc__header">
        <div className="rp-logo-dd-acc__pill">02 Producto RappiCuenta</div>
        <div className="rp-logo-dd-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-logo-dd-acc__container">
        <h2 className="rp-logo-dd-acc__title">Logotipo</h2>
        <h3 className="rp-logo-dd-acc__subtitle">Do’s y Don’ts</h3>

        <div className="rp-logo-dd-acc__grid">

          {/* --- COLUMNA IZQUIERDA (DON'T) --- */}
          <div className="rp-logo-dd-acc__col">
            {/* Fila 1: Badge */}
            <div className="logo-dd-row-badge">
              <span className="logo-dd-badge logo-dd-badge--dont">DON'T</span>
            </div>

            {/* Fila 2: Imagen */}
            <div className="logo-dd-row-img">
              <img src={logoDont} alt="Uso incorrecto logotipo" />
            </div>

            {/* Fila 3: Icono (X) */}
            <div className="logo-dd-row-icon">
              <div className="logo-dd-indicator logo-dd-cross">X</div>
            </div>

            {/* Fila 4: Texto */}
            <div className="logo-dd-row-text">
              <p className="rp-logo-dd-acc__reason">
                Siempre el cobrand arriba
                en la parte superior y nuestra marcas siempre en la izquierda
              </p>
            </div>
          </div>

          {/* --- COLUMNA DERECHA (DO) --- */}
          <div className="rp-logo-dd-acc__col">
            {/* Fila 1: Badge */}
            <div className="logo-dd-row-badge">
              <span className="logo-dd-badge logo-dd-badge--do">DO</span>
            </div>

            {/* Fila 2: Imagen */}
            <div className="logo-dd-row-img">
              <img src={logoDo} alt="Uso correcto logotipo" />
            </div>

            {/* Fila 3: Icono (Check) */}
            <div className="logo-dd-row-icon">
              <div className="logo-dd-indicator logo-dd-check">✓</div>
            </div>

            {/* Fila 4: Texto (Vacío) */}
            <div className="logo-dd-row-text"></div>
          </div>

        </div>
      </div>

      <div className="rp-logo-dd-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}