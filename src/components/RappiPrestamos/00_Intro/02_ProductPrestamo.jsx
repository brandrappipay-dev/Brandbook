import "./02_productPrestamo.css";

import girlImage from "../../../assets/imgs/RappiPrestamos/Prestamos_Img_1.png"; 

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function ProductPrestamo() {
  return (
    <section className="rp-prod-prestamo" id="product-prestamo">
      
      {/* Franja lateral degradada */}
      <div className="rp-prod-prestamo__strip" />
      
      {/* Sombra de fondo */}
      <img src={bgShadow} alt="" className="rp-prod-prestamo__bg" />

      {/* HEADER SUPERIOR DERECHA */}
      <div className="rp-prod-prestamo__header">
        <div className="rp-prod-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        {/* Flecha de navegación global */}
        <div className="rp-prod-prestamo__nav-arrow">
             <img src={arrowWhite} alt="Arrow" />
        </div>
      </div>

      <div className="rp-prod-prestamo__container">
        
        <div className="rp-prod-prestamo__grid">
          
          {/* --- COLUMNA IZQUIERDA (Texto) --- */}
          <div className="rp-prod-prestamo__left">
            
            <h2 className="rp-prod-prestamo__title">RappiPréstamo</h2>

            {/* Subtítulo grande */}
            <h3 className="rp-prod-prestamo__headline">
              La vida no espera,<br />
              aprovecha tu<br />
              RappiPréstamo
            </h3>

            <div className="rp-prod-prestamo__text-block">
              <p className="rp-prod-prestamo__desc">
                RappiPréstamo es la evolución del crédito personal: 100% 
                digital, sin papeleo y sin filas. Olvídate de esperar días por 
                una respuesta; aquí pides tu préstamo desde la app y 
                recibes el desembolso en minutos directamente en tu 
                RappiCuenta. Es plata para lo que necesites, a la velocidad 
                de un clic y con la transparencia de saber siempre cuánto 
                vas a pagar. Así de fácil.
              </p>
              
              <p className="rp-prod-prestamo__note">
                Un crédito de libre inversión que te ayudará a cumplir tus metas.
              </p>
            </div>

          </div>

          {/* --- COLUMNA DERECHA (Imagen) --- */}
          <div className="rp-prod-prestamo__right">
            <div className="rp-prod-prestamo__img-wrapper">
              {/* La imagen ya trae la flecha integrada según indicaste */}
              <img 
                src={girlImage} 
                alt="Usuario RappiPréstamo" 
                className="rp-prod-prestamo__img" 
              />
            </div>
          </div>

        </div>

      </div>

      {/* FOOTER INFERIOR */}
      <div className="rp-prod-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}