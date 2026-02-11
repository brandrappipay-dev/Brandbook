import "./01_visualesPrestamo.css";

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

// IMÁGENES EXPORTADAS (Asegúrate de tenerlas en la carpeta)
import img1 from "../../../assets/imgs/RappiPrestamos/Visuales_Prestamos_1.png"; 
import img2 from "../../../assets/imgs/RappiPrestamos/Visuales_Prestamos_2.png"; 

export default function VisualesPrestamo() {
  return (
    <section className="rp-vis-prestamo" id="visuales-prestamo">
      
      {/* Franja lateral */}
      <div className="rp-vis-prestamo__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-vis-prestamo__bg" />

      {/* HEADER */}
      <div className="rp-vis-prestamo__header">
        <div className="rp-vis-prestamo__pill">
          05 Producto RappiPréstamo
        </div>
        <img src={arrowWhite} alt="Arrow" className="rp-vis-prestamo__arrow-icon" />
      </div>

      <div className="rp-vis-prestamo__container">
        
        {/* Título Principal */}
        <h2 className="rp-vis-prestamo__title">Elementos visuales</h2>

        {/* Subtítulo Específico */}
        <p className="rp-vis-prestamo__subtitle">
            Shooting RappiPréstamo <span className="highlight-coral">Persona Natural</span>
        </p>

        {/* Contenedor de las Imágenes */}
        <div className="rp-vis-prestamo__grid">
            <div className="rp-vis-prestamo__item">
                <img src={img1} alt="Hombre RappiPréstamo" />
            </div>
            <div className="rp-vis-prestamo__item">
                <img src={img2} alt="Pareja RappiPréstamo" />
            </div>
        </div>

      </div>

      {/* Footer */}
      <div className="rp-vis-prestamo__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>05</span>
      </div>
    </section>
  );
}