import "./01_visuales.css";
// Assets generales
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// TUS 5 IMÁGENES
// Asegúrate de exportarlas y ponerles estos nombres o ajustar la ruta
import img1 from "../../../assets/imgs/RappiCuenta/Visual_1_RC.png"; // Hamburguesa
import img2 from "../../../assets/imgs/RappiCuenta/Visual_2_RC.png"; // Comida asiática
import img3 from "../../../assets/imgs/RappiCuenta/Visual_3_RC.png"; // Celular Bolsillos
import img4 from "../../../assets/imgs/RappiCuenta/Visual_4_RC.png"; // Perro y Señor
import img5 from "../../../assets/imgs/RappiCuenta/Visual_5_RC.png"; // La vertical derecha

export default function VisualsAccount() {
  return (
    <section className="rp-vis-grid" id="visuals-account">
      
      {/* Franja lateral */}
      <div className="rp-vis-grid__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-vis-grid__bg" />

      {/* HEADER */}
      <div className="rp-vis-grid__header">
        <div className="rp-vis-grid__pill">
          02 Producto RappiCuenta
        </div>
        <div className="rp-vis-grid__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-vis-grid__container">
        
        {/* Título Principal */}
        <h2 className="rp-vis-grid__title">Visuales</h2>

        {/* EL GRID MAGICO (4 Cuadros + 1 Vertical) */}
        <div className="rp-vis-grid__layout">
          
          {/* Fila 1, Columna 1 */}
          <div className="rp-vis-item">
            <img src={img1} alt="Visual Hamburguesa" />
          </div>

          {/* Fila 1, Columna 2 */}
          <div className="rp-vis-item">
            <img src={img2} alt="Visual Comida" />
          </div>

          {/* Fila 2, Columna 1 */}
          <div className="rp-vis-item">
            <img src={img3} alt="Visual App Bolsillos" />
          </div>

          {/* Fila 2, Columna 2 */}
          <div className="rp-vis-item">
            <img src={img4} alt="Visual Perro" />
          </div>

          {/* Columna Derecha (Vertical - Ocupa 2 filas) */}
          <div className="rp-vis-item rp-vis-item--tall">
            <img src={img5} alt="Visual Vertical Bolsillo" />
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-vis-grid__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}