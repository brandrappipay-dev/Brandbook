import "./01_introRappiCuentaEmpresas.css";
import arrowSmall from "../../../assets/imgs/FlechaNegra.svg"; 
import bgShadow from "../../../assets/imgs/Fondo_Ventana.png"; 


import manImage from "../../../assets/imgs/RC_Empresas/PJ_Img_1.png"; 
import logoEmpresas from "../../../assets/imgs/RC_Empresas/Logo_Empresas.png"; 

export default function IntroRappiCuentaEmpresas_Part1() {
  return (
    <section className="rc-pj-product">
      {/* Franja lateral */}
      <div className="rc-pj-product__strip" />
      
      {/* Fondo Sombra */}
      <img src={bgShadow} alt="" className="rc-pj-product__bg" />
      
      {/* HEADER: Píldora + Flecha */}
      <div className="rc-pj-product__header">
        <div className="rc-pj-product__pill">
          04 Producto RappiCuenta Empresas
        </div>
        <div className="rc-pj-product__arrow-circle">
          <img src={arrowSmall} alt="Arrow" />
        </div>
      </div>

      <div className="rc-pj-product__container">
        
        <div className="rc-pj-product__grid">
          
          {/* COLUMNA IZQUIERDA: Texto y Logo */}
          <div className="rc-pj-product__left">
            
            {/* Logo en lugar de Título de texto */}
            <img 
              src={logoEmpresas} 
              alt="RappiCuenta Empresas" 
              className="rc-pj-product__logo-title" 
            />

            <div className="rc-pj-product__text-content">
              <p className="rc-pj-product__desc">
                Sabemos que en el mundo empresarial, la agilidad y la liquidez lo son todo. 
                Por eso, en RappiPay hemos creado la solución financiera que tu negocio estaba esperando.
              </p>

              <p className="rc-pj-product__desc">
                Te presentamos RappiCuenta Empresas, una herramienta 100% digital que elimina la 
                burocracia bancaria tradicional para que te concentres en lo que importa: crecer.
              </p>

              <div className="rc-pj-product__list-block">
                <p className="rc-pj-product__list-title">
                  Lo que RappiCuenta Empresas hace por ti:
                </p>
                
                <p className="rc-pj-product__list-item">
                  <strong>Dispersión de Nómina Ágil:</strong> Paga a tu equipo sin complicaciones.
                </p>
                <p className="rc-pj-product__list-item">
                  <strong>Ahorro Inteligente:</strong> No solo guardes tu dinero, multiplícalo con nuestras Bóvedas de alta rentabilidad.
                </p>
                <p className="rc-pj-product__list-item">
                  <strong>Recaudo Digital:</strong> Facilita la vida a tus clientes recibiendo pagos mediante códigos QR y Links personalizados.
                </p>
                <p className="rc-pj-product__list-item">
                  <strong>Seguridad Bancaria:</strong> Tranquilidad garantizada con aprobación de pagos mediante control dual y límites diarios personalizables.
                </p>
              </div>
            </div>

          </div>

          {/* COLUMNA DERECHA: Imagen */}
          <div className="rc-pj-product__right">
            <div className="rc-pj-product__img-wrapper">
              <img 
                src={manImage} 
                alt="Empresario RappiCuenta" 
                className="rc-pj-product__img" 
              />

            </div>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="rc-pj-product__footer">
        <span>Brand Style Guide RappiPay</span>
        <span>04</span>
      </div>
    </section>
  );
}