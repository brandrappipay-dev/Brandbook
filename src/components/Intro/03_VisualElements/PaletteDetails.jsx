import "./paletteDetails.css";

export default function PaletteDetails() {
  return (
    <section className="rp-proportions">
      {/* Globales */}
      <div className="rp-proportions__strip" />
      <div className="rp-proportions__tag">01 Marca RappiPay</div>

      <div className="rp-proportions__container">
        
        {/* Título Principal */}
        <h2 className="rp-proportions__title">Paleta de color</h2>

        {/* Subtítulo y Descripción */}
        <div className="rp-proportions__header">
          <h3 className="rp-prop-subtitle">Proporción de paleta</h3>
          <p className="rp-prop-desc">
            Para una correcta proporción cromática, el color primario es el que debe tener 
            mayor peso y presencia en el conjunto de nuestras creatividades. Los colores 
            secundarios se utilizan como acento en iconos, ilustración, botones, etc.
          </p>
        </div>

        {/* --- GRÁFICO DE BARRAS DE COLOR (CSS PURO) --- */}
        <div className="rp-palette-chart">
          
          {/* 1. Color Primario: BLANCO (El más grande) */}
          <div className="rp-bar-item rp-bg-white">
            <div className="rp-bar-info text-black">
              <span className="rp-bar-label">Color primario</span>
              <span className="rp-bar-hex">#ffffff</span>
            </div>
          </div>

          {/* 2. Color Primario: NEGRO */}
          <div className="rp-bar-item rp-bg-black">
            <div className="rp-bar-info text-white">
              <span className="rp-bar-label">Color primario</span>
              <span className="rp-bar-hex">#000000</span>
            </div>
          </div>

          {/* 3. Colores Secundarios (Bloque agrupado) */}
          <div className="rp-secondary-group">
            {/* Secundario 1 */}
            <div className="rp-bar-row" style={{ background: "#e2e0eb" }}>
              <span className="rp-row-label">Color secundario</span>
              <span className="rp-row-hex">#e2e0eb</span>
            </div>
            {/* Secundario 2 */}
            <div className="rp-bar-row" style={{ background: "#f1f1f1" }}>
              <span className="rp-row-label">Color secundario</span>
              <span className="rp-row-hex">#f1f1f1</span>
            </div>
            {/* Secundario 3 (Beige) */}
            <div className="rp-bar-row" style={{ background: "#d6c6b9" }}>
              <span className="rp-row-label">Color secundario</span>
              <span className="rp-row-hex">#d6c6b9</span>
            </div>
            {/* Secundario 4 */}
            <div className="rp-bar-row" style={{ background: "#c1c1cd" }}>
              <span className="rp-row-label">Color secundario</span>
              <span className="rp-row-hex">#c1c1cd</span>
            </div>
          </div>

          {/* 4. Gradient (Pie de página) */}
          <div className="rp-bar-gradient">
            <div className="rp-grad-left">
              <span className="rp-dot" style={{borderColor: '#eac5ff'}}></span> Gradient <span className="rp-hex-tiny">#eac5ff</span>
            </div>
            <div className="rp-grad-center">
              Solo utilizar en detalles pequeños para destacar
            </div>
            <div className="rp-grad-right">
              <span className="rp-dot" style={{borderColor: '#6168db'}}></span> <span className="rp-hex-tiny">#6168db</span>
            </div>
          </div>

        </div>

      </div>

      <div className="rp-proportions__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}