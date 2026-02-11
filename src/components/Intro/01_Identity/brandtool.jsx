import "./brandtool.css";

import collageImg from "../../../assets/imgs/MarcaRappiPay/Fotos_Life.png"; 

export default function BrandTool() {
  return (
    <section className="rp-tool">
      {/* Franja lateral derecha */}
      <div className="rp-tool__strip" />

      {/* Tag flotante */}
      <div className="rp-tool__tag">01 Marca RappiPay</div>

      <div className="rp-tool__container">
        
        {/* LADO IZQUIERDO: IMAGEN */}
        <div className="rp-tool__image-col">
          <img 
            src={collageImg} 
            alt="Collage Lifehackers" 
            className="rp-tool__img" 
          />
        </div>

        {/* LADO DERECHO: TEXTO */}
        <div className="rp-tool__text-col">
          <h2 className="rp-tool__title">
            Somos la <br />
            herramienta de <br />
            los <span className="rp-tool__underline">Lifehackers</span>
          </h2>
        </div>

      </div>

      {/* Footer */}
      <div className="rp-tool__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>03</span>
      </div>
    </section>
  );
}