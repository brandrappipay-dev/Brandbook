
import ProductCard from "../components/RappiCard/00_Intro/02_ProductCard.jsx";
import IntroRappiCard from "../components/RappiCard/00_Intro/IntroRappiCard.jsx";
import SectionIntroCard from "../components/RappiCard/00_Intro/SectionIntroCard.jsx";
import LogoConstructionCard from "../components/RappiCard/01_Logotipo/01_LogotypeCard.jsx";
import LogoCobrandingCard from "../components/RappiCard/01_Logotipo/02_LogoCobrandingCard.jsx";
import LogoCobrandingDosDontsCard from "../components/RappiCard/01_Logotipo/03_LogoDontsDoCard.jsx";

import VisualElementsCard from "../components/RappiCard/02_ElementosVisuales/01_VisualElementsCard.jsx";
import ShootingCard from "../components/RappiCard/03_Fotografia/01_ShootingCard.jsx";
import ShootingContextCard from "../components/RappiCard/03_Fotografia/02_shootingContext.jsx";
import ShootingDontsDo from "../components/RappiCard/03_Fotografia/03_ShootingDontsDo.jsx"
import IlustrationCard from "../components/RappiCard/04_Ilustracion/01_IlustrationCard.jsx"
import LegalsCard from "../components/RappiCard/05_Legales/01_LegalsCard.jsx";
import LegalsFormatsCard from "../components/RappiCard/05_Legales/02_LegalsFormatsCard.jsx";
import LegalsScreensCard from "../components/RappiCard/05_Legales/03_LegalsScreensCard.jsx";
import VisualsCard from "../components/RappiCard/06_Visuales/01_VisualesCard.jsx";
import StickersCard from "../components/RappiCard/06_Visuales/02_StickersCard.jsx";




export default function SectionRappiCard() {
  return (
    <>
      {/* 00. INTRO RAPPICARD (Animación Fan Out) */}
      <div className="snap-section" id="card-intro">
        <IntroRappiCard />
      </div>
      {/* 00.1 RappiCard (Producto) */}
      <div className="snap-section">
        <ProductCard />
      </div>

      {/* 01. LogoTipo */}
      <div className="snap-section" id="card-logo">
        <SectionIntroCard title="Logotipo" label="03 Producto RappiCard" />
      </div>
      <div className="snap-section">
        <LogoConstructionCard />
      </div>
      <div className="snap-section">
        <LogoCobrandingCard />
      </div>
      <div className="snap-section">
        <LogoCobrandingDosDontsCard />
      </div>

      {/* 02. Elementos Visuales */}
      <div className="snap-section" id="card-visuals">
        <SectionIntroCard title="Elementos Visuales" label="03 Producto RappiCard" />
      </div>

      <div className="snap-section">
        <VisualElementsCard />
      </div>

      {/* 03. Fotografia */}
      <div className="snap-section" id="card-fotography">
        <SectionIntroCard title="Fotografía" label="03 Producto RappiCard" />
      </div>
      <div className="snap-section">
        <ShootingCard />
      </div>

      <div className="snap-section">
        <ShootingContextCard />
      </div>
      <div className="snap-section">
        <ShootingDontsDo />
      </div>

      {/* 04. Ilustracion */}
      <div className="snap-section" id="card-ilustration">
        <SectionIntroCard title="Ilustración" label="03 Producto RappiCard" />
      </div>
      <div className="snap-section">
        <IlustrationCard />
      </div>
         <div className="snap-section">
        <StickersCard />
      </div>


      {/* 05. Legales */}
      <div className="snap-section" id="card-legales">
        <SectionIntroCard title="Legales" label="03 Producto RappiCard" />
      </div>
      <div className="snap-section">
        <LegalsCard />
      </div>
      <div className="snap-section">
        <LegalsFormatsCard />
      </div>
      <div className="snap-section">
        <LegalsScreensCard />
      </div>

      {/* 06. Visuales */}
      <div className="snap-section" id="card-visuales">
        <SectionIntroCard title="Visuales" label="03 Producto RappiCard" />
      </div>

      <div className="snap-section">
        <VisualsCard />
      </div>

   

    </>
  );
}