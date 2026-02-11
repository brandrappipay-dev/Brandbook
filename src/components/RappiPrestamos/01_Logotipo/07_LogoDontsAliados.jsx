import "./07_logoDontsAliadosPrestamo.css";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoDontsAliadosPrestamo() {
  return (
    <section className="rp-dd-aliados" id="logo-donts-aliados">
      
      {/* Franja lateral */}
      <div className="rp-dd-aliados__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-dd-aliados__bg" />

      {/* HEADER */}
      <div className="rp-dd-aliados__header">
        <div className="rp-dd-aliados__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-dd-aliados__arrow-icon" />
      </div>

      <div className="rp-dd-aliados__container">
        
        {/* Títulos */}
        <h4 className="rp-dd-aliados__section-title">Logotipo</h4>
        <h2 className="rp-dd-aliados__main-title">Usos incorrectos</h2>

        {/* --- GRID ESTRUCTURAL --- */}
        <div className="rp-dd-aliados__grid">

            {/* CABECERA: Badge DON'T */}
            <div className="rp-dd-grid-header">
                <span className="rp-dd-badge-dont">DON'T</span>
            </div>
            <div /><div /> {/* Espaciadores */}

            {/* --- FILA 1: Cobranding a la Izquierda --- */}
            <div className="rp-dd-grid-visual">
                <div className="rp-dd-visual-row">
                    <span className="rp-dd-text-cobranding">Cobranding</span>
                    <div className="rp-dd-pipe" />
                    
                    {/* Logo Normal */}
                    <div className="rp-dd-fake-logo-stack">
                        <span className="rp-dd-text-main">RappiPréstamo</span>
                        <span className="rp-dd-text-sub">ALIADOS</span>
                    </div>
                </div>
            </div>

            <div className="rp-dd-grid-x">
                <div className="rp-dd-cross-icon">✕</div>
            </div>

            <div className="rp-dd-grid-reason">
                <span className="rp-dd-reason-pill">Nuestra logotipo siempre a la derecha</span>
            </div>

            {/* --- FILA 2: Tipografía Incorrecta (Serif) --- */}
            <div className="rp-dd-grid-visual">
                <div className="rp-dd-visual-row">
                     {/* Logo Serif */}
                     <div className="rp-dd-fake-logo-stack">
                        <span className="rp-dd-text-main">RappiPréstamo</span>
                        <span className="rp-dd-text-sub rp-dd-serif">ALIADOS</span>
                    </div>
                    <div className="rp-dd-pipe" />
                    <span className="rp-dd-text-cobranding">Cobranding</span>
                </div>
            </div>

            <div className="rp-dd-grid-x">
                <div className="rp-dd-cross-icon">✕</div>
            </div>

            <div className="rp-dd-grid-reason">
                <span className="rp-dd-reason-pill">Siempre será con tipografía Sequel Roman Head</span>
            </div>

            {/* --- FILA 3: Posición Incorrecta (Alineado a la derecha) --- */}
            <div className="rp-dd-grid-visual">
                <div className="rp-dd-visual-row">
                    {/* Logo con ALIADOS alineado a la DERECHA */}
                     <div className="rp-dd-fake-logo-stack rp-dd-align-right">
                        <span className="rp-dd-text-main">RappiPréstamo</span>
                        <span className="rp-dd-text-sub">ALIADOS</span>
                    </div>

                    <div className="rp-dd-pipe" />
                    
                    <span className="rp-dd-text-cobranding">Cobranding</span>
                </div>
            </div>

            <div className="rp-dd-grid-x">
                <div className="rp-dd-cross-icon">✕</div>
            </div>

            <div className="rp-dd-grid-reason">
                {/* Texto corregido */}
                <span className="rp-dd-reason-pill">No cambiar posición de texto</span>
            </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-dd-aliados__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}