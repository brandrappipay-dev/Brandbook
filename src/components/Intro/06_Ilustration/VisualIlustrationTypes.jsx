import "./visualIlusTypes.css"; 
import illusTypesImg from "../../../assets/imgs/MarcaRappiPay/Ilustracion_2.png"; 

export default function VisualIllustrationTypes() {
  return (
    <section className="rp-types">
      {/* Globales Renombrados */}
      <div className="rp-types__strip" />
      <div className="rp-types__tag">01 Marca RappiPay</div>

      <div className="rp-types__container">
        
        <h2 className="rp-types__title">Tipos de Ilustración</h2>

        <div className="rp-types__grid">
          
          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rp-types__left">
            
            <div className="rp-text-block">
                <h3 style={{ 
                    fontSize: '28px', 
                    fontWeight: '400', 
                    marginBottom: '30px',
                    color: '#fff' 
                }}>
                    Cuantificación de Uso:
                </h3>
                
                <p className="rp-types__desc" style={{ marginBottom: '30px' }}>
                    Para mantener esta jerarquía visual, el uso <br/>
                    de la ilustración debe ser una excepción táctica.
                </p>

                <p className="rp-types__desc" style={{ marginBottom: '30px' }}>
                    Como regla general, la ilustración no debe superar el 15% <br/>
                    del total de las piezas de comunicación externa (marketing, <br/>
                    redes sociales, OOH).
                </p>

                <p className="rp-types__desc">
                    El 85% restante de la comunicación debe sostenerse en <br/>
                    nuestro sistema gráfico principal (tipografía, fotografía y <br/>
                    bloques de color).
                </p>
            </div>

          </div>

          {/* --- COLUMNA DERECHA --- */}
          <div className="rp-types__right">
            
            <div className="rp-types__collage-container">
              <img src={illusTypesImg} className="rp-types__img" alt="Ilustración 15% uso" />
            </div>

            <div className="rp-types__gamut">
              <span className="rp-types__label">GAMA DE COLOR DE ILUSTRACIÓN</span>
              <div className="rp-types__bars">
                <span style={{ background: '#383838' }} />
                <span style={{ background: '#2e008b' }} />
                <span style={{ background: '#dcdcdc' }} />
                <span style={{ background: '#e0c3fc' }} />
                <span style={{ background: '#ffffff' }} />
                <span style={{ background: '#6a6ce0' }} />
              </div>
            </div>

          </div>

        </div>

      </div>

      <div className="rp-types__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}