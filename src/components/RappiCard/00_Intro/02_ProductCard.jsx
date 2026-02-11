import "./02_productCard.css";
// Imagen del hombre con la tarjeta negra
import productCardImg from "../../../assets/imgs/RappiCard/Hombre_Card.png"; 
// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function ProductCard() {
  return (
    // CAMBIO: Clase única 'rp-prod-rc'
    <section className="rp-prod-rc" id="product-card">
      
      {/* Franja lateral */}
      <div className="rp-prod-rc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-prod-rc__bg" />

      {/* HEADER */}
      <div className="rp-prod-rc__header">
        <div className="rp-prod-rc__pill">
          03 Producto RappiCard
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-prod-rc__arrow-icon" />
      </div>

      <div className="rp-prod-rc__container">
        
        <div className="rp-prod-rc__grid">
          
          {/* --- COLUMNA IZQUIERDA --- */}
          <div className="rp-prod-rc__left">
            
            <h2 className="rp-prod-rc__title">RappiCard</h2>

            <div className="rp-prod-rc__text-block">
              <p className="rp-prod-rc__desc">
                Gestionada por RappiPay y respaldada por Davivienda, la 
                RappiCard redefine lo que una tarjeta de crédito debe ser. 
                Al combinar la seguridad de la red Visa con una experiencia 
                de usuario 100% digital, ofrecemos un producto único:
              </p>
              
              <ul className="rp-prod-rc__list">
                <li>- Cero cuota de manejo.</li>
                <li>- Cashback.</li>
                <li>- Control total desde el celular.</li>
              </ul>

              <p className="rp-prod-rc__desc">
                Nuestra marca es el puente entre la banca tradicional y el 
                futuro digital.<br />
                En estas páginas, definimos cómo proyectamos esa unión.
              </p>
            </div>

          </div>

          {/* --- COLUMNA DERECHA --- */}
          <div className="rp-prod-rc__right">
            <div className="rp-prod-rc__img-wrapper">
              <img 
                src={productCardImg} 
                alt="Hombre con RappiCard" 
                className="rp-prod-rc__img" 
              />
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-prod-rc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}