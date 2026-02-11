import "./visualIconography.css"; 

// --- IMPORTACIÓN DE ÍCONOS NUMERADOS ---
// Asumimos que están en orden de lista (1-8 Izquierda, 9-16 Derecha)
import icon1 from "../../../assets/imgs/MarcaRappiPay/icons/1_Icono.svg";   // ENVÍOS
import icon2 from "../../../assets/imgs/MarcaRappiPay/icons/2_Icono.svg";   // COBROS
import icon3 from "../../../assets/imgs/MarcaRappiPay/icons/3_Icono.svg";   // RECARGAS
import icon4 from "../../../assets/imgs/MarcaRappiPay/icons/4_Icono.svg";   // TRANSFERENCIAS
import icon5 from "../../../assets/imgs/MarcaRappiPay/icons/5_Icono.svg";   // SERVICIOS
import icon6 from "../../../assets/imgs/MarcaRappiPay/icons/6_Icono.svg";   // CELULAR
import icon7 from "../../../assets/imgs/MarcaRappiPay/icons/7_Icono.svg";   // PARQUEO
import icon8 from "../../../assets/imgs/MarcaRappiPay/icons/8_Icono.svg";   // RETIRO

import icon9 from "../../../assets/imgs/MarcaRappiPay/icons/9_Icono.svg";   // SOLICITUD
import icon10 from "../../../assets/imgs/MarcaRappiPay/icons/10_Icono.svg"; // ACTIVACIÓN
import icon11 from "../../../assets/imgs/MarcaRappiPay/icons/11_Icono.svg"; // INTERNET
import icon12 from "../../../assets/imgs/MarcaRappiPay/icons/12_Icono.svg"; // CONTACTLESS
import icon13 from "../../../assets/imgs/MarcaRappiPay/icons/13_Icono.svg"; // TRANSPORTE
import icon14 from "../../../assets/imgs/MarcaRappiPay/icons/14_Icono.svg"; // SEGURIDAD
import icon15 from "../../../assets/imgs/MarcaRappiPay/icons/15_Icono.svg"; // CONTROL
import icon16 from "../../../assets/imgs/MarcaRappiPay/icons/16_Icono.svg"; // 4XMIL
import DownloadButton from "../../Shared/DownloadButton";

export default function VisualIconography() {

  // Datos Columna Izquierda (1 al 8)
  const leftColumn = [
    { icon: icon1, label: "ENVÍOS" },
    { icon: icon2, label: "COBROS" },
    { icon: icon3, label: "RECARGAS" },
    { icon: icon4, label: "TRANSFERENCIAS $$" },
    { icon: icon5, label: "PAGOS DE SERVICIOS" },
    { icon: icon6, label: "RECARGAS A CELULAR" },
    { icon: icon7, label: "PARQUEO INTELIGENTE" },
    { icon: icon8, label: "RETIRO DE DINERO" },
  ];

  // Datos Columna Derecha (9 al 16)
  const rightColumn = [
    { icon: icon9, label: "SOLICITUD" },
    { icon: icon10, label: "ACTIVACIÓN" },
    { icon: icon11, label: "COMPRA POR INTERNET" },
    { icon: icon12, label: "PAGO SIN CONTACTO" },
    { icon: icon13, label: "ÚSALA EN TM, SITP Y MÍO" },
    { icon: icon14, label: "SEGURIDAD" },
    { icon: icon15, label: "CONTROLA TU DINERO" },
    { icon: icon16, label: "4XMIL" },
  ];

  return (
    <section className="rp-icons">
      {/* Globales */}
      <div className="rp-icons__strip" />
      <div className="rp-icons__tag">01 Marca RappiPay</div>

      <div className="rp-icons__container">
        
        {/* Título Principal */}
        <h2 className="rp-icons__title">Iconografía</h2>
        
        {/* Subtítulo en Píldora */}
        <div className="rp-icons__subtitle-pill">
          Beneficios y funcionalidades
        </div>

        {/* Grid de Íconos */}
        <div className="rp-icons__grid">
          
          {/* Columna Izquierda */}
          <div className="rp-icons__column">
            {leftColumn.map((item, index) => (
              <div className="rp-icons__item" key={index}>
                <div className="rp-icons__icon-box">
                  <img src={item.icon} alt={item.label} className="rp-icons__img" />
                </div>
                <span className="rp-icons__label">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Columna Derecha */}
          <div className="rp-icons__column">
            {rightColumn.map((item, index) => (
              <div className="rp-icons__item" key={index}>
                <div className="rp-icons__icon-box">
                  <img src={item.icon} alt={item.label} className="rp-icons__img" />
                </div>
                <span className="rp-icons__label">{item.label}</span>
              </div>
            ))}
          </div>

        </div>

      </div>
            <DownloadButton
              url="https://drive.google.com/drive/folders/1z4PvUYqme1ETer0Iut1EkphmV2eGaGdY"
              theme="dark"
              className="rp-constr-download-btn"
            />

      <div className="rp-icons__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}