import "./01_iconografiaPrestamo.css";

// IMÁGENES
import iconDark from "../../../assets/imgs/RappiPrestamos/EV_3.png";   // Icono blanco sobre fondo negro
import iconLight from "../../../assets/imgs/RappiPrestamos/EV_4.png"; // Icono negro sobre fondo blanco
import contextImg from "../../../assets/imgs/RappiPrestamos/Prestamos_Img_4.png"; // Celular con flecha integrada

// Assets generales
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function IconografiaPrestamoAliados() {
    return (
        <section className="rp-icon-prestamo" id="iconografia-prestamo">

            {/* Franja lateral */}
            <div className="rp-icon-prestamo__strip" />

            {/* Fondo Sombra */}
            <img src={bgShadow} alt="" className="rp-icon-prestamo__bg" />

            {/* HEADER */}
            <div className="rp-icon-prestamo__header">
                <div className="rp-icon-prestamo__pill">
                    05 Producto RappiPréstamo
                </div>
                <img src={arrowWhite} alt="Arrow" className="rp-icon-prestamo__arrow-icon" />
            </div>

            <div className="rp-icon-prestamo__container">

                {/* Título Principal */}
                <h2 className="rp-icon-prestamo__title">Iconografía</h2>

                <div className="rp-icon-prestamo__grid">

                    {/* COLUMNA IZQUIERDA: Iconos y Texto */}
                    <div className="rp-icon-prestamo__left">

                        {/* Fila de Iconos */}
                        <div className="rp-icon-row">
                            {/* CAMBIO: Quitamos clases modificadoras */}
                            <div className="rp-icon-box">
                                <img src={iconDark} alt="Icono RappiPréstamo Dark" />
                            </div>
                            <div className="rp-icon-box">
                                <img src={iconLight} alt="Icono RappiPréstamo Light" />
                            </div>
                        </div>

                        {/* Texto Explicativo */}
                        <p className="rp-icon-prestamo__desc">
                            Usos: El ícono solo se utilizará en piezas que no contengan
                            suficiente información para el usuario, invitándolo a hacer clic para expandirla.
                        </p>

                    </div>

                    {/* COLUMNA DERECHA: Imagen de Contexto */}
                    <div className="rp-icon-prestamo__right">
                        <div className="rp-icon-img-wrapper">
                            <img src={contextImg} alt="Uso de icono en contexto" />
                        </div>
                    </div>

                </div>

            </div>

            {/* Footer */}
            <div className="rp-icon-prestamo__footer">
                <span>Brand Style Guide RappiPay</span>
                <span>05</span>
            </div>
        </section>
    );
}