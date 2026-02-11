import "./productAccount.css"; 
import accountImg from "../../assets/imgs/RappiCuenta/RappiCuenta_Mujer.png"; 
import arrowSmall from "../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../assets/imgs/Fondo_Ventana.png"; 

export default function ProductAccount() {
  return (
    <section className="rp-account">
      {/* Franja lateral */}
      <div className="rp-account__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rp-account__bg" />
      
      {/* HEADER: Píldora + Flecha Separada */}
      <div className="rp-account__header">
        <div className="rp-account__pill">
          02 Producto RappiCuenta
        </div>
        {/* El círculo de la flecha */}
        <div className="rp-account__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rp-account__container">
        
        <div className="rp-account__grid">
          
          {/* COLUMNA IZQUIERDA */}
          <div className="rp-account__left">
            
            <h2 className="rp-account__title">RappiCuenta</h2>

            <p className="rp-account__desc">
              Te presentamos RappiCuenta. Di adiós para siempre a las cuotas de manejo 
              y hola a una cuenta que te da rentabilidad solo por tener tu saldo con nosotros.
            </p>

            <p className="rp-account__desc">
              Dale nombre a tus metas con nuestros "Bolsillos" y observa cómo tu futuro 
              toma forma en "Bóvedas" que hacen crecer tu dinero. Recibe tu sueldo, paga 
              tus servicios y usa tu tarjeta débito para todo, en cualquier parte del mundo.
            </p>

            <p className="rp-account__desc">
              Esto no es solo una cuenta de ahorros. Es el motor de tus planes, 
              100% digital y 100% tuyo.
            </p>
          </div>

          {/* COLUMNA DERECHA */}
          <div className="rp-account__right">
            <div className="rp-account__img-wrapper">
              <img 
                src={accountImg} 
                alt="Mujer con RappiCard" 
                className="rp-account__img" 
              />
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rp-account__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>02</span>
      </div>
    </section>
  );
}