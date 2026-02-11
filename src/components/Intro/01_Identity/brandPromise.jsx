import "./brandPromise.css";

// --- ZONA DE IMPORTACIÓN DE IMÁGENES ---
import womanImg from "../../../assets/imgs/MarcaRappiPay/Mujer_2.png"; // La señora de la izquierda
import dogImg from "../../../assets/imgs/MarcaRappiPay/Perro.png";     // El perro/mano de la derecha

// --- ZONA DE IMPORTACIÓN DE ICONOS ---
import heartIcon from "../../../assets/imgs/MarcaRappiPay/icono_corazon.svg"; // Icono Corazón
import plusIcon from "../../../assets/imgs/MarcaRappiPay/icono_mas.svg";   // Icono Más (+)
import dollarIcon from "../../../assets/imgs/MarcaRappiPay/icono_pesos.svg"; // Icono Dinero ($)

export default function BrandPromise() {
  return (
    <section className="rp-promise" id="brand-promise">

        <div className="rp-promise__strip" />
      {/* Tag flotante */}
      <div className="rp-promise__tag">01 Marca RappiPay</div>

      <div className="rp-promise__container">
        <h2 className="rp-promise__title">Qué prometemos</h2>

        <div className="rp-promise__grid">
          
          {/* COLUMNA 1: IMAGEN IZQUIERDA */}
          <div className="rp-promise__img-wrapper">
            <img src={womanImg} alt="Mujer sonriendo" className="rp-promise__img" />
          </div>

          {/* COLUMNA 2: TARJETAS PEQUEÑAS (Vertical stack) */}
          <div className="rp-promise__col-left">
            
            {/* Card 1 */}
            <div className="rp-card rp-card--horizontal">
              <div className="rp-card__icon-badge">
                <img src={heartIcon} alt="" />
              </div>
              <p>Siempre reflejar un ahorro en tiempo frente al manejo tradicional del dinero.</p>
            </div>

            {/* Card 2 */}
            <div className="rp-card rp-card--horizontal">
              <div className="rp-card__icon-badge">
                <img src={plusIcon} alt="" />
              </div>
              <p>Que las personas van a tener siempre el control sobre su dinero, sabrán dónde está y qué está pasando con él.</p>
            </div>

            {/* Card 3 */}
            <div className="rp-card rp-card--horizontal">
              <div className="rp-card__icon-badge">
                <img src={heartIcon} alt="" />
              </div>
              <p>Crear beneficios y funciones 100% pensadas en el usuario.<br/><br/>Estar disponibles cuándo quieran nuestros clientes.</p>
            </div>

          </div>

          {/* COLUMNA 3: TARJETAS GRANDES */}
          <div className="rp-promise__col-right">
            
            {/* Card 4 (Grande arriba) */}
            <div className="rp-card rp-card--vertical">
              <div className="rp-card__icon-badge">
                <img src={heartIcon} alt="" />
              </div>
              <p>Productos financieros que puedan ser 100% controlados desde nuestra plataforma, que se puedan usar intuitivamente y totalmente transparentes.</p>
            </div>

            {/* Card 5 (Grande abajo) */}
            <div className="rp-card rp-card--vertical">
              <div className="rp-card__icon-badge">
                <img src={dollarIcon} alt="" />
              </div>
              <p>Usar todos los recursos tecnológicos disponibles para dar los mejores niveles de seguridad para nuestros clientes.</p>
            </div>

          </div>

          {/* COLUMNA 4: IMAGEN DERECHA */}
          <div className="rp-promise__img-wrapper">
            <img src={dogImg} alt="Mascota" className="rp-promise__img" />
          </div>

        </div>
      </div>

      {/* Footer Line */}
      <div className="rp-promise__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}