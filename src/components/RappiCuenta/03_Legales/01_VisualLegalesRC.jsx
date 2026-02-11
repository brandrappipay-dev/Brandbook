import "./01_legalsRC.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";


import legalesDiagram from "../../../assets/imgs/RappiCuenta/Legales_RC.png"; 
import DownloadButton from "../../Shared/DownloadButton";

export default function LegalsAccount() {
  return (
    <section className="rp-leg-acc" id="legals-account">
      
      {/* Franja lateral */}
      <div className="rp-leg-acc__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-leg-acc__bg" />

      {/* HEADER */}
      <div className="rp-leg-acc__header">
        <div className="rp-leg-acc__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-leg-acc__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-leg-acc__container">
        
        <h2 className="rp-leg-acc__title">Legales</h2>

        <div className="rp-leg-acc__grid">
          
          {/* --- COLUMNA IZQUIERDA (TEXTO) --- */}
          <div className="rp-leg-acc__left">
            
            <p className="rp-leg-acc__intro">
              Al ser una entidad vigilada por los organismos regulatorios del 
              gobierno debemos cumplir algunas reglas básicas así de esta 
              forma esta respaldados por el aval del departamento de legal 
              de RappiPay Compañía de Financiamiento S.A.
            </p>

            <p className="rp-leg-acc__intro">
              La diagramación estándar para las piezas donde esté nuestro 
              producto RappiCuenta debe tener:
            </p>

            {/* Lista con divisores */}
            <hr className="rp-leg-acc__divider" />
            <p className="rp-leg-acc__list-item">
              El sello de Vigilado SFC de manera vertical al lado inferior izquierdo.
            </p>
            
            <hr className="rp-leg-acc__divider" />
            <p className="rp-leg-acc__list-item">
              El logo de RappiCuenta de manera horizontal en la esquina inferior izquierda.
            </p>
            
            <hr className="rp-leg-acc__divider" />
            <p className="rp-leg-acc__list-item">
              La entidad RappiPay CF S.A. de manera vertical en la parte inferior derecha.
            </p>

            <hr className="rp-leg-acc__divider" />
            <p className="rp-leg-acc__list-item">
              Fogafín de manera horizontal en la esquina inferior derecha.
            </p>

          </div>

          {/* --- COLUMNA DERECHA (IMAGEN TÉCNICA) --- */}
          <div className="rp-leg-acc__right">
            <img 
              src={legalesDiagram} 
              className="rp-leg-acc__img" 
              alt="Diagrama de legales RappiCuenta" 
            />
          </div>

        </div>

      </div>
           <DownloadButton
                      url="https://drive.google.com/drive/folders/1M81Z_bco92HSIh-6dXdL-n8P5HiGVTCo?usp=drive_link"
                      theme="light" 
                      className="rp-constr-download-btn"
                  />

      {/* Footer */}
      <div className="rp-leg-acc__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}