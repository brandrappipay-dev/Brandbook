import "./brandIdentity.css";
// Asegúrate de tener estas imágenes o cambia la ruta
import womanImg from "../../../assets/imgs/MarcaRappiPay/Mujer_1.png";


export default function BrandIdentity() {
  return (
    <section className="rp-identity" id="brand-start">
      {/* Glow lateral derecho (Efecto morado) */}
      <div className="rp-identity__glow" />

      {/* Tag flotante superior derecha */}
      <div className="rp-identity__tag">01 Marca RappiPay</div>

      <div className="rp-identity__container">
        
        {/* COLUMNA IZQUIERDA: TEXTO */}
        <div className="rp-identity__text-col">
          <h2 className="rp-identity__title">Qué somos</h2>
          
          <div className="rp-identity__description">
            <p>
              Somos una Compañía de Financiamiento que nació para hacer las cosas
              diferente. Creamos productos que entregan beneficios reales, pero que
              sobre todo buscan ahorrarle tiempo a la gente y hacerle la vida más fácil.
            </p>
            <p>
              Nacimos como una billetera virtual y siendo la vertical financiera de Rappi,
              pero hemos evolucionado a entidad financiera y nos vemos en el mercado
              como la fintech o neobanco que innova a través de la tecnología.
            </p>
            <p>
              El haber crecido dentro de Rappi nos ayuda a tener datos de consumo
              muy importantes de nuestros usuarios actuales y los potenciales. Así
              sabemos a quién llegarle, cómo y cómo retenerlo. La data es de nuestros
              puntos favorables más grandes ya que nuestro segmento principal hasta
              el 2025 ha sido HVU de Rappi.
            </p>
          </div>
        </div>

        {/* COLUMNA DERECHA: IMAGEN */}
        <div className="rp-identity__image-col">
          <div className="rp-identity__image-wrapper">
            <img src={womanImg} alt="Mujer usando RappiPay" className="rp-identity__img" />
        
          </div>
        </div>

      </div>

      {/* Footer Line */}
      <div className="rp-identity__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}