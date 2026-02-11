import "./visualFullScreen.css"; 
import imgMobile from "../../../assets/imgs/MarcaRappiPay/Visual_2.png"; 

export default function VisualMockupMobile() {
  return (
    <section className="rp-full-screen">
      {/* Barra lateral */}
      <div className="rp-full-screen__strip" />
      
      {/* Imagen Full */}
      <img 
        src={imgMobile} 
        alt="Mockup Mobile RappiPay" 
        className="rp-full-screen__img" 
      />
    </section>
  );
}