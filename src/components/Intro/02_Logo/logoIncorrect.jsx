import "./logoIncorrect.css";

export default function LogoIncorrect() {
  return (
    <section className="rpy_inc_section" id="logo-incorrect">
      <div className="rpy_inc_strip" />
      <div className="rpy_inc_tag">01 Marca RappiPay</div>

      <div className="rpy_inc_container">
        <h4 className="rpy_inc_section-title">Logotipo</h4>
        <h2 className="rpy_inc_title">Usos incorrectos</h2>

        <div className="rpy_inc_grid">
          
          {/* HEADER */}
          <div className="rpy_inc_header-cell">
             <span className="rpy_inc_badge">DON'T</span>
          </div>
          <div /><div />

          {/* FILA 1 */}
          <div className="rpy_inc_visual-col">
            <span className="rpy_inc_fake-text">Cobranding</span>
            <div className="rpy_inc_pipe" />
            <span className="rpy_inc_fake-logo">RappiPay</span>
          </div>
          <div className="rpy_inc_x-col"><div className="rpy_inc_cross">✕</div></div>
          <div className="rpy_inc_reason-col">
            <span className="rpy_inc_pill">Nuestra marca siempre a la derecha</span>
          </div>

          {/* FILA 2 */}
          <div className="rpy_inc_visual-col">
            <span className="rpy_inc_fake-logo" style={{ fontFamily: 'Times New Roman, serif' }}>RappiPay</span>
            <div className="rpy_inc_pipe" />
            <span className="rpy_inc_fake-text">Cobranding</span>
          </div>
          <div className="rpy_inc_x-col"><div className="rpy_inc_cross">✕</div></div>
          <div className="rpy_inc_reason-col">
            <span className="rpy_inc_pill">Logotipo siempre con tipografía Sequel Roman Head</span>
          </div>

          {/* FILA 3 */}
          <div className="rpy_inc_visual-col">
            <span className="rpy_inc_fake-logo">Rappipay</span> 
            <div className="rpy_inc_pipe" />
            <span className="rpy_inc_fake-text">Cobranding</span>
          </div>
          <div className="rpy_inc_x-col"><div className="rpy_inc_cross">✕</div></div>
          <div className="rpy_inc_reason-col">
            <span className="rpy_inc_pill">No cambiar tipografía y altas</span>
          </div>

        </div>
      </div>

      <div className="rpy_inc_footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}