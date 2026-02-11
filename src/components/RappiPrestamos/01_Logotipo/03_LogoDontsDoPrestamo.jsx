import "./03_logoDontsDoPrestamo.css";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function LogoDontsDoPrestamo() {
  return (
    <section className="rp-dd-prestamo" id="logo-dontsdo-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-dd-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-dd-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-dd-prestamo__header">
        <div className="rp-dd-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-dd-prestamo__arrow-icon" />
      </div>

      <div className="rp-dd-prestamo__container">
        
        {/* Título pequeño */}
        <h4 className="rp-dd-prestamo__section-title">Logotipo</h4>

        {/* Título Principal Centrado */}
        <h2 className="rp-dd-prestamo__main-title">Usos incorrectos</h2>

        {/* Badge DON'T centrado arriba de la lista */}
        <div className="rp-dd-prestamo__badge-container">
            <span className="rp-dd-prestamo__badge-dont">DON'T</span>
        </div>

        {/* LISTA DE ERRORES */}
        <div className="rp-dd-prestamo__list">

          {/* ITEM 1 */}
          <div className="rp-dd-prestamo__item">
            <div className="rp-dd-prestamo__visual">
               <span className="rp-dd-text-white">Cobranding</span>
               <div className="rp-dd-divider"></div>
               <span className="rp-dd-text-white">RappiPréstamo</span>
               {/* Icono de X roja */}
               <div className="rp-dd-icon-x">X</div> 
            </div>
            <div className="rp-dd-prestamo__explanation">
              Nuestra logotipo siempre a la derecha
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="rp-dd-prestamo__item">
            <div className="rp-dd-prestamo__visual">
               {/* Simulamos tipografía incorrecta con serif */}
               <span className="rp-dd-text-serif">RappiPréstamo</span>
               <div className="rp-dd-divider"></div>
               <span className="rp-dd-text-white">Cobranding</span>
               <div className="rp-dd-icon-x">X</div>
            </div>
            <div className="rp-dd-prestamo__explanation">
              Siempre será con tipografía<br/>Sequel Roman Head
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="rp-dd-prestamo__item">
            <div className="rp-dd-prestamo__visual">
               {/* Simulamos minúsculas incorrectas */}
               <span className="rp-dd-text-lowercase">Rappipréstamo</span>
               <div className="rp-dd-divider"></div>
               <span className="rp-dd-text-white">Cobranding</span>
               <div className="rp-dd-icon-x">X</div>
            </div>
            <div className="rp-dd-prestamo__explanation">
              No cambiar tipografía y mayúsculas
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-dd-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}