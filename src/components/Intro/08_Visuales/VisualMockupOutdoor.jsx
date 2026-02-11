import "./visualFullScreen.css"; 
import imgOutdoor from "../../../assets/imgs/MarcaRappiPay/Visual_1.png"; 

export default function VisualMockupOutdoor() {
  return (
    <section className="rp-full-screen">
      {/* Barra lateral */}
      <div className="rp-full-screen__strip" />
      
      <img 
        src={imgOutdoor} 
        alt="Mockup Outdoor RappiPay" 
        className="rp-full-screen__img rp-img-contain-mobile" 
      />
    </section>
  );
}