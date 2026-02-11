import "./03_logoIncorrectAccount.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

export default function LogoIncorrectAccount() {
  return (
    <section className="rp-incorrect-acc" id="logo-incorrect-account">
      
      {/* Franja lateral */}
      <div className="rp-incorrect-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-incorrect-acc__bg" />

      {/* HEADER: Píldora + Flecha */}
      <div className="rp-incorrect-acc__header">
        <div className="rp-incorrect-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-incorrect-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-incorrect-acc__container">
        
        <h4 className="rp-incorrect-acc__section-title">Logotipo</h4>
        <h2 className="rp-incorrect-acc__title">Usos incorrectos</h2>

        {/* --- GRILLA MAESTRA --- */}
        <div className="rp-incorrect-acc__grid">
          
          {/* == CABECERA (Fila 0) == */}
          {/* Col 1: DON'T */}
          <div className="rp-grid-header-cell">
             <span className="rp-dont-badge">DON'T</span>
          </div>
          {/* Col 2 y 3: Vacías */}
          <div /> 
          <div />

          {/* == FILA 1: ORDEN == */}
          <div className="rp-grid-visual">
            <span className="rp-fake-text">Cobranding</span>
            <div className="rp-pipe" />
            <span className="rp-fake-logo">RappiCuenta</span>
          </div>
          
          <div className="rp-grid-x">
             <div className="rp-cross-icon">✕</div>
          </div>
          
          <div className="rp-grid-reason">
            <span className="rp-reason-pill">Nuestro logotipo siempre a la derecha</span>
          </div>

          {/* == FILA 2: TIPOGRAFÍA == */}
          <div className="rp-grid-visual">
            <span className="rp-fake-logo">RappiCuenta</span>
            <div className="rp-pipe" />
            <span className="rp-fake-text" style={{ fontFamily: 'Times New Roman, serif' }}>
              Cobranding
            </span>
          </div>
          
          <div className="rp-grid-x">
             <div className="rp-cross-icon">✕</div>
          </div>
          
          <div className="rp-grid-reason">
            <span className="rp-reason-pill">
                Siempre será con tipografía<br/>
                Sequel Roman Head
            </span>
          </div>

          {/* == FILA 3: MINÚSCULAS == */}
          <div className="rp-grid-visual">
            <span className="rp-fake-logo" style={{ textTransform: 'none' }}>Rappicuenta</span> 
            <div className="rp-pipe" />
            <span className="rp-fake-text">Cobranding</span>
          </div>
          
          <div className="rp-grid-x">
             <div className="rp-cross-icon">✕</div>
          </div>
          
          <div className="rp-grid-reason">
            <span className="rp-reason-pill">No cambiar tipografía y mayúsculas</span>
          </div>

        </div>
        {/* --- FIN GRILLA --- */}

      </div>

      <div className="rp-incorrect-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}