import "./03_logoIncorrectPJ.css";
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoIncorrectPJ() {
    return (
        <section className="rc-pj-inc" id="pj-logo-incorrect">

            {/* Franja lateral */}
            <div className="rc-pj-inc__strip" />

            {/* Fondo Sombra */}
            <img src={bgShadow} alt="" className="rc-pj-inc__bg" />

            {/* HEADER */}
            <div className="rc-pj-inc__header">
                <div className="rc-pj-inc__pill">
                    04 Producto RappiCuenta Empresas
                </div>
                <div className="rc-pj-inc__arrow-circle">
                    <img src={arrowSmall} alt="Arrow" />
                </div>
            </div>

            <div className="rc-pj-inc__container">

                <h4 className="rc-pj-inc__section-title">Logotipo</h4>
                <h2 className="rc-pj-inc__title">Usos incorrectos</h2>

                {/* --- GRILLA MAESTRA --- */}
                <div className="rc-pj-inc__grid">

                    {/* == CABECERA (Don't Badge) == */}
                    <div className="rc-pj-grid-header-cell">
                        <span className="rc-pj-dont-badge">DON'T</span>
                    </div>
                    <div /><div />

                    {/* == FILA 1: ORDEN (Cobranding a la izquierda) == */}
                    <div className="rc-pj-grid-visual">
                        <span className="rc-pj-fake-text">Cobranding</span>
                        <div className="rc-pj-pipe" />

                        {/* Logo Empresas Falso (Simulado con texto) */}
                        <div className="rc-pj-logo-stack">
                            <span className="rc-pj-fake-logo-main">RappiCuenta</span>
                            <span className="rc-pj-fake-logo-sub">EMPRESAS</span>
                        </div>
                    </div>

                    <div className="rc-pj-grid-x">
                        <div className="rc-pj-cross-icon">✕</div>
                    </div>

                    <div className="rc-pj-grid-reason">
                        <span className="rc-pj-reason-pill">Nuestro logotipo siempre a la derecha</span>
                    </div>

                    {/* == FILA 2: TIPOGRAFÍA INCORRECTA == */}
                    <div className="rc-pj-grid-visual">
                        <div className="rc-pj-logo-stack">
                            <span className="rc-pj-fake-logo-main">RappiCuenta</span>
                            <span className="rc-pj-fake-logo-sub">EMPRESAS</span>
                        </div>
                        <div className="rc-pj-pipe" />
                        {/* Fuente Serif Incorrecta */}
                        <span className="rc-pj-fake-text">
                            Cobranding
                        </span>
                    </div>

                    <div className="rc-pj-grid-x">
                        <div className="rc-pj-cross-icon">✕</div>
                    </div>

                    <div className="rc-pj-grid-reason">
                        <span className="rc-pj-reason-pill">
                            Siempre será con tipografía<br />
                            Sequel Roman Head
                        </span>
                    </div>

                    {/* == FILA 3: FORMATO DE TEXTO (Minúsculas/Fuente rara en logo) == */}
                    <div className="rc-pj-grid-visual">
                        {/* Logo deforme */}
                        <div className="rc-pj-logo-stack">
                            <span className="rc-pj-fake-logo-main" style={{ textTransform: 'none', fontWeight: '300' }}>Rappicuenta</span>
                            <span className="rc-pj-fake-logo-sub" style={{ letterSpacing: '0px' }}>empresas</span>
                        </div>
                        <div className="rc-pj-pipe" />
                        <span className="rc-pj-fake-text">Cobranding</span>
                    </div>

                    <div className="rc-pj-grid-x">
                        <div className="rc-pj-cross-icon">✕</div>
                    </div>

                    <div className="rc-pj-grid-reason">
                        <span className="rc-pj-reason-pill">No cambiar tipografía y mayúsculas</span>
                    </div>

                </div>

            </div>

            <div className="rc-pj-inc__footer">
                <span>Brand Style Guide RappiPay</span>
                <span>04</span>
            </div>
        </section>
    );
}