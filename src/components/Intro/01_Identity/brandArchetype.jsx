import "./brandArchetype.css";
// TUS ICONOS
import sageIcon from "../../../assets/imgs/MarcaRappiPay/Icono_Viejo.png";
import outlawIcon from "../../../assets/imgs/MarcaRappiPay/icono_Fuerza.png";

export default function BrandArchetype() {
  return (
    <section className="rp-archetype" id="brand-archetype">
      {/* Elementos Globales */}
      <div className="rp-archetype__strip" />
      <div className="rp-archetype__tag">01 Marca RappiPay</div>

      <div className="rp-archetype__container">
        
        {/* LADO IZQUIERDO: TÍTULO */}
        <div className="rp-archetype__title-col">
          <h2 className="rp-archetype__title">Arquetipo</h2>
        </div>

        {/* LADO DERECHO: TARJETAS */}
        <div className="rp-archetype__cards-col">
          
          {/* CARD 1: EL SABIO */}
          <div className="rp-arch-card">
            <div className="rp-arch-card__icon-wrapper">
              <img src={sageIcon} alt="El Sabio" />
            </div>
            <h3 className="rp-arch-card__title">EL SABIO</h3>
            <p className="rp-arch-card__desc">
              Es responsable, fomenta el aprendizaje y el pensamiento crítico; 
              para él es importante forjar conocimiento y dar valor al prójimo.
            </p>
            <p className="rp-arch-card__quote">Ayuda a tomar mejores decisiones</p>
          </div>

          {/* CARD 2: EL FUERA DE LA LEY */}
          <div className="rp-arch-card">
            <div className="rp-arch-card__icon-wrapper">
              <img src={outlawIcon} alt="El Fuera de la Ley" />
            </div>
            <h3 className="rp-arch-card__title">EL FUERA DE LA LEY</h3>
            <p className="rp-arch-card__desc">
              Este arquetipo deja entrever una personalidad rebelde, intrépida y 
              lista para romper las reglas de la cotidianidad.
            </p>
            <p className="rp-arch-card__quote">Busca hackear el sistema</p>
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="rp-archetype__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}