import "./03_visualElementsPrestamo.css";

// Assets
import visualWoman from "../../../assets/imgs/RappiPrestamos/Prestamos_Img_2.png";
import arrowWhite from "../../../assets/imgs/Flecha.svg";
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png";

export default function VisualElementsPrestamo() {
    return (
        <section className="rpprestamo-visuals">
            {/* Franja lateral */}
            <div className="rpprestamo-visuals__strip" />

            {/* Fondo Sombra */}
            <img src={bgShadow} alt="" className="rpprestamo-visuals__bg" />

            {/* HEADER */}
            <div className="rpprestamo-visuals__header">
                <div className="rpprestamo-visuals__pill">
                    05 Producto RappiPréstamo
                </div>
                <div className="rpprestamo-visuals__arrow-circle">
                    <img src={arrowWhite} alt="Arrow" />
                </div>
            </div>

            <div className="rpprestamo-visuals__container">
                <div className="rpprestamo-visuals__grid">

                    {/* COLUMNA IZQUIERDA */}
                    <div className="rpprestamo-visuals__left">
                        <h2 className="rpprestamo-visuals__title">Elementos visuales</h2>

                        <p className="rpprestamo-visuals__desc">
                            Para que todo se sienta como parte del mismo universo, compartimos un ADN visual.
                            Nuestra tipografía, paleta de color (y sus reglas de oro) y la dirección de shooting
                            son la base de RappiPay y no cambian en esta sección de RappiPréstamos.
                        </p>

                        <p className="rpprestamo-visuals__desc">
                            Ahora, entremos en el universo de RappiPréstamos y RappiPréstamos Aliados.
                            En este capítulo descubrirás la personalidad única de este producto:
                            El shooting de personas y su diagramación.
                        </p>

                        <div className="rpprestamo-visuals__alert-badge">
                            EN ESTE PRODUCTO NO UTILIZAMOS EL GRADIENT.
                        </div>

                        <div className="rpprestamo-visuals__categories">
                            <div className="rpprestamo-visuals__cat-pill">
                                RappiPréstamo PN (Persona Natural)
                            </div>
                            <div className="rpprestamo-visuals__cat-pill">
                                RappiPréstamo Aliados (Persona Natural con negocio)
                            </div>
                        </div>
                    </div>

                    {/* COLUMNA DERECHA */}
                    <div className="rpprestamo-visuals__right">
                        <div className="rpprestamo-visuals__img-wrapper">
                            <img
                                src={visualWoman}
                                alt="Elementos Visuales RappiPréstamo"
                                className="rpprestamo-visuals__img"
                            />
                        </div>
                    </div>

                </div>
            </div>

            {/* Footer */}
            <div className="rpprestamo-visuals__footer">
                <span>Brand Style Guide RappiPay</span>
                <span>05</span>
            </div>
        </section>
    );
}