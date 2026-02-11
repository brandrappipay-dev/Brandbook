import "./05_productAliadosPrestamo.css";

// IMAGEN (Asegúrate de que sea la del hombre, que ya trae la flecha)
import manImage from "../../../assets/imgs/RappiPrestamos/Aliados_Img_1.png"; 

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function ProductAliadosPrestamo() {
  return (
    <section className="rp-prod-aliados" id="product-aliados-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-prod-aliados__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-prod-aliados__bg" />

      {/* HEADER */}
      <div className="rp-prod-aliados__header">
        <div className="rp-prod-aliados__pill">
          05 Producto RappiPréstamo
        </div>
        <div className="rp-prod-aliados__nav-arrow">
             <img src={arrowWhite} alt="Arrow" />
        </div>
      </div>

      <div className="rp-prod-aliados__container">
        
        <div className="rp-prod-aliados__grid">
          
          {/* --- COLUMNA IZQUIERDA (Texto) --- */}
          <div className="rp-prod-aliados__left">
            
            <div className="rp-prod-aliados__headings">
                <h2 className="rp-prod-aliados__title">RappiPréstamo</h2>
                <h3 className="rp-prod-aliados__subtitle">ALIADOS</h3>
            </div>

            <div className="rp-prod-aliados__text-block">
              <p className="rp-prod-aliados__desc">
                <strong>Tu negocio, al siguiente nivel.</strong> "Creamos una solución 
                financiera que entiende el ritmo de los emprendedores. Un 
                préstamo de libre inversión pensado por y para aliados de la App:
              </p>
              
              <p className="rp-prod-aliados__desc">
                <strong>100% Digital:</strong> Olvida las sucursales físicas; gestiona todo 
                desde tu panel de aliado.
              </p>

              <p className="rp-prod-aliados__desc">
                <strong>Sin letra pequeña:</strong> Tasas fijas y cuotas claras que se adaptan 
                a tu flujo de caja.
              </p>

              <p className="rp-prod-aliados__desc">
                <strong>Uso libre:</strong> Úsalo para nómina, marketing, insumos o lo que tu 
                emprendimiento pida. Porque si tu negocio crece, todos 
                crecemos. Activa tu potencial con RappiPréstamos Aliados.
              </p>
            </div>

          </div>

          {/* --- COLUMNA DERECHA (Imagen) --- */}
          <div className="rp-prod-aliados__right">
            <div className="rp-prod-aliados__img-wrapper">
              {/* La imagen ya trae la flecha integrada */}
              <img 
                src={manImage} 
                alt="Aliado RappiPréstamo" 
                className="rp-prod-aliados__img" 
              />
            </div>
          </div>

        </div>

      </div>

      {/* FOOTER */}
      <div className="rp-prod-aliados__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}