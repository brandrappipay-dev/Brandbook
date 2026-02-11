import "./visualProductUniverse.css"; 
import arrowIcon from "../../../assets/imgs/Flecha.svg"; 


export default function VisualProductUniverse() {
  return (
    <section className="rp-universe">
      {/* Globales */}
      <div className="rp-universe__strip" />
      
      {/* Header */}
      <div className="rp-universe__header">
        <div className="rp-universe__pill">01 Marca RappiPay</div>
        <div className="rp-universe__arrow-circle">
           <img src={arrowIcon} alt="Arrow" />
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="rp-universe__container">
        
        <h1 className="rp-universe__title">
          Aquí comienza <br />
          el universo de <br />
          nuestros productos.
        </h1>

        <p className="rp-universe__desc">
          Aunque cada uno cumple una función única, todos nacen de un mismo sistema visual. Los 
          elementos gráficos clave (tipografía, colores, iconos) se mantienen consistentes para crear un 
          ecosistema unificado y reconocible. Las variaciones son intencionales y sutiles, respondiendo 
          solo a las necesidades específicas de cada producto para potenciar su identidad.
        </p>

      </div>

      {/* Footer con cambio de sección a 02 */}
      <div className="rp-universe__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}