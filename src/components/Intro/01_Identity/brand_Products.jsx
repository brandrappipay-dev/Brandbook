import "./brand_Products.css";

// Importa tus iconos aquí (Solo la figurita negra)
import cardIcon from "../../../assets/imgs/MarcaRappiPay/Ic_PR_1.svg";
import loanIcon from "../../../assets/imgs/MarcaRappiPay/Ic_PR_2.svg";
import accountIcon from "../../../assets/imgs/MarcaRappiPay/Ic_PR_3.svg";
import insuranceIcon from "../../../assets/imgs/MarcaRappiPay/Ic_PR_4.svg";
import businessIcon from "../../../assets/imgs/MarcaRappiPay/Ic_PR_5.svg";

export default function BrandProducts() {
  const products = [
    {
      title: "RappiCard",
      icon: cardIcon,
      desc: "Te presentamos nuestro producto insignia. La llave maestra diseñada para materializar tus más grandes deseos. Una tarjeta de crédito exclusiva que pone a tu alcance un poder que redefine el mercado en Colombia."
    },
    {
      title: "RappiPréstamos",
      icon: loanIcon,
      desc: "Entre tus planes y la realidad, solo hay minutos de distancia. RappiPréstamo es tu solución financiera al instante: sin filas, sin papeleo, sin complicaciones. Pídelo desde tu app, recíbelo en tu RappiCuenta y úsalo para eso que tanto quieres."
    },
    {
      title: "RappiCuenta",
      icon: accountIcon,
      desc: "Descubre el producto que te da control total: te permite ahorrar sin esfuerzo y ver tu dinero crecer día a día. Úsalo cuando quieras, sin condiciones. Además, prepárate para un nuevo nivel de beneficios."
    },
    {
      title: "Seguros",
      icon: insuranceIcon,
      desc: "Vive sin pausas, nosotros te cubrimos. Con Seguros, protege lo que más te importa en minutos. Tu tranquilidad 100% digital, sin papeleos y al instante desde tu app. Disfruta el hoy, asegurando tu mañana."
    },
    {
      title: "RappiCuenta Empresas",
      icon: businessIcon,
      desc: "Olvida la burocracia. RappiCuenta Empresas es la plataforma 100% digital para la agilidad de tu negocio. Controla todos tus pagos: nómina, proveedores, transferencias y haz crecer tu dinero diariamente con nuestras Bóvedas. El control de tus finanzas, sin fricción.",
      isFullWidth: true // Esta propiedad hace que ocupe todo el ancho abajo
    }
  ];

  return (
    <section className="rp-products" id="brand-products">
      {/* Globales */}
      <div className="rp-products__strip" />
      <div className="rp-products__tag">01 Marca RappiPay</div>

      <div className="rp-products__container">
        <h2 className="rp-products__title">Nuestros productos</h2>

        <div className="rp-products__grid">
          {products.map((item, index) => (
            <div 
              key={index} 
              className={`rp-prod-card ${item.isFullWidth ? "rp-prod-card--full" : ""}`}
            >
              {/* Título (Píldora superior) */}
              <div className="rp-prod-card__title-badge">
                {item.title}
              </div>

              {/* Icono (Círculo izquierdo) */}
              <div className="rp-prod-card__icon-badge">
                <img src={item.icon} alt="" />
              </div>

              {/* Texto */}
              <p className="rp-prod-card__text">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="rp-products__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}