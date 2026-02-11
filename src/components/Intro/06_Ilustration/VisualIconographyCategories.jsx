import "./visualIconographyCats.css";


import iconCat1 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_1.svg";  // SOLICITUD
import iconCat2 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_2.svg";  // ACTIVACIÓN
import iconCat3 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_3.svg";  // TARJETA FÍSICA
import iconCat4 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_4.svg";  // CUPO
import iconCat5 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_5.svg";  // PAGAR TARJETA
import iconCat6 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_6.svg";  // INTERÉS
import iconCat7 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_7.svg";  // AVANCES

import iconCat8 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_8.svg";  // CUOTAS
import iconCat9 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_9.svg";  // FECHA DE CORTE
import iconCat10 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_10.svg"; // COMISIONES
import iconCat11 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_11.svg"; // SEGURIDAD
import iconCat12 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_12.svg"; // EXTRACTOS
import iconCat13 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_13.svg"; // TRANSACCIONES
import iconCat14 from "../../../assets/imgs/MarcaRappiPay/icons/Cat_14.svg"; // PERMISOS
import DownloadButton from "../../Shared/DownloadButton";

export default function VisualIconographyCategories() {

  // Datos Columna Izquierda
  const leftColumn = [
    { icon: iconCat1, label: "SOLICITUD" },
    { icon: iconCat2, label: "ACTIVACIÓN" },
    { icon: iconCat3, label: "TARJETA FÍSICA Y DIGITAL" },
    { icon: iconCat4, label: "CUPO" },
    { icon: iconCat5, label: "PAGAR TARJETA" },
    { icon: iconCat6, label: "INTERÉS" },
    { icon: iconCat7, label: "AVANCES" },
  ];

  // Datos Columna Derecha
  const rightColumn = [
    { icon: iconCat8, label: "CUOTAS" },
    { icon: iconCat9, label: "FECHA DE CORTE Y FECHA LÍMITE" },
    { icon: iconCat10, label: "COMISIONES" },
    { icon: iconCat11, label: "SEGURIDAD" },
    { icon: iconCat12, label: "EXTRACTOS" },
    { icon: iconCat13, label: "TRANSACCIONES" },
    { icon: iconCat14, label: "PERMISOS" },
  ];

  return (
    <section className="rp-cats">
      {/* Globales */}
      <div className="rp-cats__strip" />
      <div className="rp-cats__tag">01 Marca RappiPay</div>

      <div className="rp-cats__container">

        {/* Título Principal */}
        <h2 className="rp-cats__title">Iconografía</h2>

        {/* Subtítulo en Píldora */}
        <div className="rp-cats__subtitle-pill">
          Categorías
        </div>

        {/* Grid de Íconos */}
        <div className="rp-cats__grid">

          {/* Columna Izquierda */}
          <div className="rp-cats__column">
            {leftColumn.map((item, index) => (
              <div className="rp-cats__item" key={index}>
                <div className="rp-cats__icon-box">
                  <img src={item.icon} alt={item.label} className="rp-cats__img" />
                </div>
                <span className="rp-cats__label">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Columna Derecha */}
          <div className="rp-cats__column">
            {rightColumn.map((item, index) => (
              <div className="rp-cats__item" key={index}>
                <div className="rp-cats__icon-box">
                  <img src={item.icon} alt={item.label} className="rp-cats__img" />
                </div>
                <span className="rp-cats__label">{item.label}</span>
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

      <div className="rp-cats__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>01</span>
      </div>
    </section>
  );
}