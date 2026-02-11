import "./03_shootingDontsDoPrestamo.css";

// IMÁGENES
import shootDont1 from "../../../assets/imgs/RappiPrestamos/Prestamos_Dont_1.png";
import shootDont2 from "../../../assets/imgs/RappiPrestamos/Prestamos_Dont_2.png";
import shootDo1 from "../../../assets/imgs/RappiPrestamos/Prestamos_Do_1.png";
import shootDo2 from "../../../assets/imgs/RappiPrestamos/Prestamos_Do_2.png";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function ShootingDosDontsPrestamo() {
  return (
    <section className="rp-shoot-dd-prestamo" id="shooting-dosdonts-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-shoot-dd-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-shoot-dd-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-shoot-dd-prestamo__header">
        <div className="rp-shoot-dd-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-shoot-dd-prestamo__arrow-icon" />
      </div>

      <div className="rp-shoot-dd-prestamo__container">
        
        {/* 1. TÍTULOS (Alineados a la izquierda) */}
        <div className="rp-shoot-dd-prestamo__titles">
            <h2 className="rp-shoot-dd-prestamo__title">Fotografía</h2>
            <h3 className="rp-shoot-dd-prestamo__subtitle">Do’s y Don’ts</h3>
        </div>
        
        {/* 2. AVISO CENTRAL (Ahora separado y centrado) */}
        <div className="rp-shoot-dd-prestamo__alert">
            ESTE PRODUCTO NO UTILIZAMOS EL GRADIENT.
        </div>

        {/* 3. GRID COMPARATIVO */}
        <div className="rp-shoot-dd-prestamo__grid">

            {/* COLUMNA IZQUIERDA (DON'T) */}
            <div className="rp-shoot-dd-col">
                <span className="rp-shoot-badge rp-shoot-badge--dont">DON'T</span>

                <div className="rp-shoot-dd-list">
                    <div className="rp-shoot-dd-item">
                        <img src={shootDont1} alt="Uso incorrecto fotografía 1" />
                        <div className="rp-shoot-indicator rp-shoot-cross">X</div>
                    </div>
                    <div className="rp-shoot-dd-item">
                        <img src={shootDont2} alt="Uso incorrecto fotografía 2" />
                        <div className="rp-shoot-indicator rp-shoot-cross">X</div>
                    </div>
                </div>
            </div>

            {/* COLUMNA DERECHA (DO) */}
            <div className="rp-shoot-dd-col">
                <span className="rp-shoot-badge rp-shoot-badge--do">DO</span>

                <div className="rp-shoot-dd-list">
                    <div className="rp-shoot-dd-item">
                        <img src={shootDo1} alt="Uso correcto fotografía 1" />
                        <div className="rp-shoot-indicator rp-shoot-check">✓</div>
                    </div>
                    <div className="rp-shoot-dd-item">
                        <img src={shootDo2} alt="Uso correcto fotografía 2" />
                        <div className="rp-shoot-indicator rp-shoot-check">✓</div>
                    </div>
                </div>
            </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-shoot-dd-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}