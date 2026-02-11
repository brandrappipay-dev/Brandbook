import "./01_visualElementsRC.css";
// Imagen del hombre con el celular
import visualMan from "../../../assets/imgs/RappiCuenta/Visual_Hombre.png"; 
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function VisualElementsRC() {
  return (
    <section className="rp-vis-acc" id="visual-elements-account">
      
      {/* Franja lateral */}
      <div className="rp-vis-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-vis-acc__bg" />

      {/* HEADER: Píldora + Flecha */}
      <div className="rp-vis-acc__header">
        <div className="rp-vis-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-vis-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-vis-acc__container">
        
        <div className="rp-vis-acc__grid">
          
          {/* --- COLUMNA IZQUIERDA (CONTENIDO) --- */}
          <div className="rp-vis-acc__left">
            
            <h2 className="rp-vis-acc__title">Elementos visuales</h2>

            <div className="rp-vis-acc__text-block">
              <p className="rp-vis-acc__desc">
                Para que todo se sienta como parte del mismo universo, compartimos un ADN visual. 
                Nuestra tipografía, paleta de color (y sus reglas de oro) y la dirección de shooting 
                son la base de RappiPay y no cambian en esta sección de RappiCuenta. Puedes repasar 
                estos pilares en el capítulo de nuestra marca RappiPay.
              </p>
              
              <p className="rp-vis-acc__desc">
                Ahora, entremos en el universo de la RappiCuenta. En este capítulo descubrirás 
                la personalidad única de este producto: el shooting de personajes para 
                'Persona Natural' y 'Persona Natural con Negocio', buenos usos visuales y 
                las guías legales.
              </p>
            </div>

            {/* BOTONES / PÍLDORAS */}
            <div className="rp-vis-acc__buttons">
              <div className="rp-vis-acc__btn">
                RappiCuenta Persona natural
              </div>
              <div className="rp-vis-acc__btn">
                RappiCuenta Persona natural con negocio
              </div>
            </div>

          </div>

          {/* --- COLUMNA DERECHA (IMAGEN) --- */}
          <div className="rp-vis-acc__right">
            <div className="rp-vis-acc__img-wrapper">
              <img 
                src={visualMan} 
                alt="Hombre con celular RappiCuenta" 
                className="rp-vis-acc__img" 
              />
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-vis-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}