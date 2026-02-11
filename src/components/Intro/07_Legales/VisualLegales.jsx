import "./visualLegales.css"; 
import arrowIcon from "../../../assets/imgs/Flecha.svg"; 
import legalesDiagram from "../../../assets/imgs/MarcaRappiPay/Legales/Legal_1.png"; 
import DownloadButton from "../../Shared/DownloadButton";

export default function VisualLegales() {
  return (
    <section className="rp-legal">
      {/* Globales */}
      <div className="rp-legal__strip" />
      
      {/* Header con Píldora + Flecha separada */}
      <div className="rp-legal__header">
        <div className="rp-legal__pill">01 Marca RappiPay</div>
        <div className="rp-legal__arrow-circle">
          <img src={arrowIcon} alt="Arrow" />
        </div>
      </div>

      <div className="rp-legal__container">
        
        <h2 className="rp-legal__title">Legales</h2>

        <div className="rp-legal__grid">
          
          {/* --- COLUMNA IZQUIERDA (TEXTO) --- */}
          <div className="rp-legal__left">
            
            <p className="rp-legal__intro">
              RappiPay al ser una entidad vigilada por los organismos regulatorios del gobierno 
              debemos cumplir algunas reglas básicas, así de esta forma está respaldados por 
              el aval del departamento de legal de RappiPay Compañía de Financiamiento S.A.
            </p>

            <p className="rp-legal__intro">
              La diagramación estándar para las piezas donde esté nuestro producto RappiPay debe tener:
            </p>

            {/* Lista con divisores */}
            <hr className="rp-legal__divider" />
            <p className="rp-legal__list-item">
              El sello de Vigilado SFC de manera vertical al lado inferior izquierdo.
            </p>
            
            <hr className="rp-legal__divider" />
            <p className="rp-legal__list-item">
              El logo de RappiPay de manera horizontal en la esquina inferior izquierda.
            </p>
            
            <hr className="rp-legal__divider" />
            <p className="rp-legal__list-item">
              La entidad RappiPay CF S.A. de manera vertical en la parte inferior derecha.
            </p>
            

          </div>

          {/* --- COLUMNA DERECHA (IMAGEN TÉCNICA) --- */}
          <div className="rp-legal__right">
            <img 
              src={legalesDiagram} 
              className="rp-legal__img" 
              alt="Diagrama de legales RappiPay" 
            />
          </div>

        </div>

      </div>
           <DownloadButton
              url="https://drive.google.com/drive/folders/1fwCigEbTPObL3Hx9SAaQSzfQzU95dXMp?usp=drive_link"
              theme="dark"
              className="rp-constr-download-btn"
            />

      <div className="rp-legal__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}