import "./02_visualElementsPJ.css";
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 

import visualWoman from "../../../assets/imgs/RC_Empresas/PJ_Img_2.png"; // Ajusta el nombre si es otro

export default function VisualElementsPJ() {
  return (
    <section className="rc-pj-visuals">
      {/* Franja lateral */}
      <div className="rc-pj-visuals__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-visuals__bg" />
      
      {/* HEADER */}
      <div className="rc-pj-visuals__header">
        <div className="rc-pj-visuals__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-visuals__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-visuals__container">
        
        <div className="rc-pj-visuals__grid">
          
          {/* COLUMNA IZQUIERDA: Textos */}
          <div className="rc-pj-visuals__left">
            
            <h2 className="rc-pj-visuals__title">Elementos visuales</h2>

            <p className="rc-pj-visuals__desc">
              Para que todo se sienta como parte del mismo universo, compartimos un ADN visual. 
              Nuestra tipografía, paleta de color (y sus reglas de oro) y la dirección de shooting 
              son la base de RappiPay y no cambian en esta sección de RappiCuenta Empresas. 
              Puedes repasar estos pilares en el capítulo de nuestra marca RappiPay.
            </p>

            <p className="rc-pj-visuals__desc">
              Ahora, entremos en el universo de la RappiCuenta Empresas. En este capítulo 
              descubrirás la personalidad única de este producto: El shooting de personas y contexto.
            </p>

            {/* BADGE NEGRO IMPORTANTE */}
            <div className="rc-pj-visuals__alert-badge">
              ESTE PRODUCTO NO UTILIZAMOS EL GRADIENT.
            </div>

            {/* LISTA DE PÍLDORAS (Items) */}
            <div className="rc-pj-visuals__categories">
              <div className="rc-pj-cat-pill">Shooting Personajes</div>
              <div className="rc-pj-cat-pill">Legales</div>
              <div className="rc-pj-cat-pill">Visuales</div>
            </div>

          </div>

          {/* COLUMNA DERECHA: Imagen */}
          <div className="rc-pj-visuals__right">
            <div className="rc-pj-visuals__img-wrapper">
              <img 
                src={visualWoman} 
                alt="Elementos Visuales RappiCuenta Empresas" 
                className="rc-pj-visuals__img" 
              />

            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-visuals__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}