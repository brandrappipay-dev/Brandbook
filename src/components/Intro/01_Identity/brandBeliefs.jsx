import "./brandBeliefs.css";
// Importamos tus imágenes (asegúrate de los nombres)
import dogImg from "../../../assets/imgs/MarcaRappiPay/Perro_2.png";
import plusIcon from "../../../assets/imgs/MarcaRappiPay/Icono_mas_blanco.svg";

export default function BrandBeliefs() {
  // Lista completa de creencias
  const beliefsList = [
    "En la decisiones financieras inteligentes, lo promovemos",
    "En las experiencias simples y 100% digitales",
    "En la agilidad sin perder la calidad",
    "En la innovación, el cambio constante y la transformación",
    "En el usuario como el centro de todo",
    "En la transparencia y la cercanía",
    "En las herramientas intuitivas, funcionalidades útiles para el día a día",
    "En los números",
    "En los emprendedores, los jóvenes, los no expertos",
    "En cuidar cada peso y recurso",
    "En educar, informar y aprender",
    "En los aliados estratégicos y su alcance, no hacemos las cosas solos",
    "En el futuro, revisamos el pasado y el día a día, pero hablamos siempre de las proyecciones"
  ];

  return (
    <section className="rp-beliefs" id="brand-beliefs">
      {/* Franja lateral derecha */}
      <div className="rp-beliefs__strip" />

      {/* Tag flotante */}
      <div className="rp-beliefs__tag">01 Marca RappiPay</div>

      <div className="rp-beliefs__container">
        
        {/* Título alineado a la izquierda arriba */}
        <h2 className="rp-beliefs__title">Nuestras creencias</h2>

        <div className="rp-beliefs__content-grid">
          {/* LADO IZQUIERDO: IMAGEN */}
          <div className="rp-beliefs__image-wrapper">
            <img 
              src={dogImg} 
              alt="Perro feliz RappiPay" 
              className="rp-beliefs__img" 
            />
          </div>

          {/* LADO DERECHO: LISTA */}
          <div className="rp-beliefs__list-wrapper">
            <ul className="rp-beliefs__list">
              {beliefsList.map((item, index) => (
                <li key={index} className="rp-beliefs__item">
                  {/* Icono + */}
                  <img src={plusIcon} alt="+" className="rp-beliefs__icon" />
                  {/* Texto */}
                  <p>{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="rp-beliefs__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}