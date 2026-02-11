import "./palette.css";
// Asegúrate de que las rutas a tus imágenes sean correctas
import paletteImg from "../../../assets/imgs/MarcaRappiPay/Paleta.png";
import starIcon from "../../../assets/imgs/MarcaRappiPay/star.svg";

export default function VisualColorPalette() {
  return (
    <section className="rp-palette" id="brand-palette">
      {/* Globales */}
      <div className="rp-palette__strip" />
      <div className="rp-palette__tag">01 Marca RappiPay</div>

      <div className="rp-palette__container">
        
        <h2 className="rp-palette__title">Paleta de color</h2>

        <div className="rp-palette__content">
          
          {/* --- IZQUIERDA --- */}
          <div className="rp-palette__left">
            
            <div className="rp-palette__image-wrapper">
              <img src={paletteImg} alt="Barras de color RappiPay" />
            </div>

            <div className="rp-palette__text-block">
              <p>
                En el camino hacia una marca más accesible, coherente y adaptable, 
                la evolución de nuestra paleta de color no ha sido un simple ejercicio estético. 
                Ha sido una fuerte decisión estratégica, profundamente conectada con nuestra forma 
                de entender el diseño: como una herramienta al servicio de las personas.
              </p>
              <p>
                Hoy contamos con una paleta más robusta, medible y escalable.
              </p>
              <p>
                Una paleta de color construida sobre la luz, que nos ayuda a iluminar mejor 
                cada punto de contacto de nuestra marca. Porque si algo tenemos claro es que 
                la accesibilidad no limita la creatividad: la potencia. Y cuando se convierte 
                en el punto de partida, no solo mejora el diseño, lo transforma.
              </p>
            </div>
          </div>

          {/* --- DERECHA: Principios --- */}
          <div className="rp-palette__right">
            <h3 className="rp-principles-title">Principios de color</h3>
            
            <div className="rp-principles-cards">
              
              {/* CARD 1: Legibilidad */}
              <div className="rp-p-card-wrapper">
                {/* Título Blanco (Default) */}
                <div className="rp-p-floating-title">
                  <span className="rp-star-txt">✦</span> Legibilidad <span className="rp-star-txt">✦</span>
                </div>
                
                <img src={starIcon} className="rp-star-deco rp-star-tl" alt="" />
                <img src={starIcon} className="rp-star-deco rp-star-tr" alt="" />

                <div className="rp-p-card">
                  <p>
                    Utilizamos una base de colores puros y contrastados (#ffffff y #000000), 
                    así como tonos de gris como #666666, #898989 y #c1c1cd para asegurar que 
                    todo nuestro contenido sea claro y fácil de leer. Esta elección garantiza que 
                    la información vital sea accesible, optimizando la experiencia del usuario 
                    en cualquier interfaz y minimizando la fatiga visual.
                  </p>
                </div>
              </div>

              {/* CARD 2: Modernidad */}
              <div className="rp-p-card-wrapper">
                {/* Título Beige (Clase extra agregada) */}
                <div className="rp-p-floating-title rp-p-floating-title--beige">
                  <span className="rp-star-txt">✦</span> Modernidad <span className="rp-star-txt">✦</span>
                </div>
                
                <img src={starIcon} className="rp-star-deco rp-star-tl" alt="" />
                <img src={starIcon} className="rp-star-deco rp-star-br" alt="" />

                <div className="rp-p-card">
                  <p>
                    Nuestra paleta, que incorpora tonos neutros (#ffffff, #e2e0eb, #c1c1cd) 
                    con acentos de oscuridad (#000000, #666666), refleja una estética limpia y tecnológica. 
                    Esta combinación nos permite comunicar innovación y sofisticación, manteniendo un aspecto 
                    pulcro y relevante en el entorno digital y proyectando la imagen de una fintech a la vanguardia.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      <div className="rp-palette__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}