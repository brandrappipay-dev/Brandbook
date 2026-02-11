import "./01_visualElementsPJ.css";
// Imagen combinada (Viñetas + Flecha)
import speechBubblesImg from "../../../assets/imgs/RC_Empresas/EV_Iconos_PJ.png"; 

// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

export default function VisualSpeechBubblePJ() {
  return (
    <section className="rc-pj-speech" id="pj-visual-speech">
      
      {/* Franja lateral */}
      <div className="rc-pj-speech__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-speech__bg" />
      
      {/* HEADER */}
      <div className="rc-pj-speech__header">
        <div className="rc-pj-speech__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-speech__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-speech__container">
        
        {/* Título de Sección */}
        <h2 className="rc-pj-speech__title">Elementos visuales</h2>

        <div className="rc-pj-speech__grid">
          
          {/* COLUMNA IZQUIERDA: Imagen de Iconos */}
          <div className="rc-pj-speech__left">
            <img 
              src={speechBubblesImg} 
              alt="Diagrama de Viñetas y Hilo Conductor" 
              className="rc-pj-speech__img" 
            />
          </div>

          {/* COLUMNA DERECHA: Texto Explicativo */}
          <div className="rc-pj-speech__right">
            
            <p className="rc-pj-speech__intro">
              La viñeta no es un simple adorno estético; funciona como un conector visual y 
              semántico entre la empresaria (el usuario) y el dispositivo (la herramienta 
              RappiCuenta Empresas).
            </p>

            <h3 className="rc-pj-speech__subtitle">
              Aquí la argumentación para este recurso gráfico:
            </h3>

            <div className="rc-pj-speech__points">
              <p className="rc-pj-speech__text">
                <strong>1. El Hilo Conductor Digital (The Digital Link)</strong> La línea blanca continua conecta 
                visualmente la mente y el rostro de la empresaria directamente con el teléfono inteligente.
              </p>

              <p className="rc-pj-speech__text">
                <strong>Por qué funciona:</strong> Alude a la característica de "Agilidad". Transmite que gestionar 
                la cuenta empresarial es tan sencillo, inmediato y cotidiano como enviar un 
                mensaje de texto o tener una conversación. Rompe con la imagen rígida y 
                burocrática de la banca tradicional.
              </p>

              <p className="rc-pj-speech__text">
                Utilizamos la viñeta como un recurso de interfaz que salta a la realidad. 
                Representa cómo <strong>RappiCuenta Empresas</strong> envuelve y potencia la visión del 
                empresario, canalizando sus necesidades de negocio directamente a través de 
                la tecnología, de forma ágil, transparente y centrada en el usuario.
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-speech__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}