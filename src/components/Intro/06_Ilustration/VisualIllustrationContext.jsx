import "./visualIlusContexts.css"; 
// Ajusta el nombre de la imagen a la que corresponda (el personaje con el celular grande)
import illusContextImg from "../../../assets/imgs/MarcaRappiPay/Ilustracion_3.png"; 

export default function VisualIllustrationContexts() {
  return (
    <section className="rp-contexts">
      {/* Globales Renombrados */}
      <div className="rp-contexts__strip" />
      <div className="rp-contexts__tag">01 Marca RappiPay</div>

      <div className="rp-contexts__container">
        
        <h2 className="rp-contexts__title">Tipos de Ilustración</h2>

        <div className="rp-contexts__grid">
          
          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rp-contexts__left">
            
            <h3 className="rp-contexts__subtitle">
                Contextos de Aplicación<br />
                Aprobados para Ilustración:
            </h3>

            {/* Item 1 */}
            <div className="rp-contexts__block">
                <p className="rp-contexts__item-title">Comunicación Interna y Corporativa:</p>
                <p className="rp-contexts__desc">
                    Para piezas dirigidas a equipos (cultura, onboarding) donde 
                    se busca fomentar cercanía y energizar el ambiente, sin diluir 
                    la promesa de marca al cliente.
                </p>
            </div>

            {/* Item 2 */}
            <div className="rp-contexts__block">
                <p className="rp-contexts__item-title">Campañas Creativas Temporales:</p>
                <p className="rp-contexts__desc">
                    Para campañas específicas (awareness, lanzamientos) que 
                    requieran alto impacto visual y un tono lúdico temporal, sin 
                    comprometer la consistencia de la marca a largo plazo.
                </p>
            </div>

            {/* Item 3 */}
            <div className="rp-contexts__block">
                <p className="rp-contexts__item-title">Co-branding y Alianzas Estratégicas:</p>
                <p className="rp-contexts__desc">
                    Únicamente al colaborar con marcas cuya identidad visual 
                    sea fuertemente ilustrativa, usándose como un "puente" 
                    visual para integrar ambas marcas armónicamente.
                </p>
            </div>

          </div>

          {/* --- COLUMNA DERECHA --- */}
          <div className="rp-contexts__right">
            
            <div className="rp-contexts__collage-container">
              <img src={illusContextImg} className="rp-contexts__img" alt="Ilustración Contextos" />
            </div>

            <div className="rp-contexts__gamut">
              <span className="rp-contexts__label">GAMA DE COLOR DE ILUSTRACIÓN</span>
              <div className="rp-contexts__bars">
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

      <div className="rp-contexts__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}