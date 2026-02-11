import "./01_visualElementsCard.css";
import visualCardImg from "../../../assets/imgs/RappiCard/RappiCard_EV.png"; 
// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function VisualElementsCard() {
  return (
    <section className="rp-vis-card" id="visual-elements-card">
      
      {/* Franja lateral */}
      <div className="rp-vis-card__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-vis-card__bg" />

      {/* HEADER: Píldora + Flecha SOLA (Sin círculo) */}
      <div className="rp-vis-card__header">
        <div className="rp-vis-card__pill">
          {/* CAMBIO: De Marca a Producto */}
          03 Producto RappiCard
        </div>
        {/* CAMBIO: Quitamos el div del círculo, dejamos la img directa */}
        <img src={arrowWhite} alt="Arrow" className="rp-vis-card__arrow-icon" />
      </div>

      <div className="rp-vis-card__container">
        
        <div className="rp-vis-card__grid">
          
          {/* --- COLUMNA IZQUIERDA (CONTENIDO) --- */}
          <div className="rp-vis-card__left">
            
            <h2 className="rp-vis-card__title">Elementos visuales</h2>

            <div className="rp-vis-card__text-block">
              <p className="rp-vis-card__desc">
                Para que todo se sienta como parte del mismo universo, compartimos un ADN visual. 
                Nuestra tipografía, paleta de color (y sus reglas de oro) y la dirección de shooting 
                son la base de RappiPay y no cambian en esta sección de RappiCard. 
                Puedes repasar estos pilares en el capítulo de nuestra marca RappiPay.
              </p>
              
              <p className="rp-vis-card__desc">
                Ahora, entremos en el universo de la RappiCard. En este capítulo descubrirás 
                la personalidad única de este producto: El shooting de personas y contexto.
              </p>
            </div>

            {/* BOTONES / PÍLDORAS (Lista vertical) */}
            <div className="rp-vis-card__buttons">
              <div className="rp-vis-card__btn">Shooting Personajes</div>
              <div className="rp-vis-card__btn">Shooting contexto</div>
              <div className="rp-vis-card__btn">Ilustración</div>
              <div className="rp-vis-card__btn">Legales</div>
              <div className="rp-vis-card__btn">Visuales</div>
            </div>

          </div>

          {/* --- COLUMNA DERECHA (IMAGEN LIMPIA) --- */}
          <div className="rp-vis-card__right">
            {/* Wrapper simple sin estilos raros */}
            <div className="rp-vis-card__img-wrapper">
              <img 
                src={visualCardImg} 
                alt="Ambiente RappiCard" 
                className="rp-vis-card__img" 
              />
              {/* SE ELIMINÓ LA FLECHA GRANDE SUPERPUESTA */}
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-vis-card__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}