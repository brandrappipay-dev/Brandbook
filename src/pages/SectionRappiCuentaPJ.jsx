// src/pages/SectionRappiCuenta.jsx

import IntroRappiCuentaPJ from "../components/RC_Empresas/01_introRappiCuentaPJ.jsx";
import SectionIntroPj from "../components/RC_Empresas/02_sectionIntroPj.jsx";
import IntroRappiCuentaPJ_1 from "../components/RC_Empresas/01_Intro/01_IntroductionPJ.jsx";
import VisualElementsPJ from "../components/RC_Empresas/01_Intro/02_VisualElements.jsx";
import LogoConstructionPJ from "../components/RC_Empresas/02_LogoTipo/01_LogoConstructionPJ.jsx";
import LogoCobrandingPJ from "../components/RC_Empresas/02_LogoTipo/02_LogoCobrandingPJ.jsx";
import LogoIncorrectPJ from "../components/RC_Empresas/02_LogoTipo/03_LogoIncorrectPJ.jsx";
import VisualSpeechBubblePJ from "../components/RC_Empresas/03_ElementosVisuales/01_VisualElementsPJ.jsx";
import ShootingPJ from "../components/RC_Empresas/04_Fotografia/01_ShootingPJ.jsx";
import MockupsPJ from "../components/RC_Empresas/04_Fotografia/02_MockupsPJ.jsx";
import PhotographyDosDontsPJ from "../components/RC_Empresas/04_Fotografia/03_PhotographyDosDontsPJ.jsx";
import LegalesPJ from "../components/RC_Empresas/05_Legales/01_LegalesPJ.jsx";
import LegalsFormatsPJ from "../components/RC_Empresas/05_Legales/02_LegalsFormatsPJ.jsx";
import LegalsScreensPJ from "../components/RC_Empresas/05_Legales/03_LegalesScreensPJ.jsx";
import VisualsPJ from "../components/RC_Empresas/06_Visuales/01_VisualsPJ.jsx";





export default function SectionRappiCuentaPJ() {
  return (
    <>
      {/* 00. INTRO RAPPICUENTA EMPRESAS */}
      <div className="snap-section" id="PJ-intro">
        <IntroRappiCuentaPJ />
      </div>

      <div className="snap-section">
        <IntroRappiCuentaPJ_1 />
      </div>
      <div className="snap-section">
        <VisualElementsPJ />
      </div>

      {/* 01. TITULO LOGOTIPO */}
      <div className="snap-section" id="PJ-logo">
        <SectionIntroPj title="Logotipo" />
      </div>
      <div className="snap-section">
        <LogoConstructionPJ />
      </div>
      <div className="snap-section">
        <LogoCobrandingPJ />
      </div>
      <div className="snap-section">
        <LogoIncorrectPJ />
      </div>

      {/* 02. ELEMENTOS VISUALES */}
      <div className="snap-section" id="PJ-visuals">
        <SectionIntroPj title="Elementos Visuales" />
      </div>
      <div className="snap-section">
        <VisualSpeechBubblePJ />
      </div>

      {/* 03. Fotografía */}
      <div className="snap-section" id="PJ-fotography">
        <SectionIntroPj title="Fotografía" />
      </div>

      <div className="snap-section">
        <ShootingPJ />
      </div>
      
      <div className="snap-section">
        <MockupsPJ />
      </div>
        <div className="snap-section">
        <PhotographyDosDontsPJ />
      </div>
          {/* 04. Legales */}
      <div className="snap-section" id="PJ-legales">
        <SectionIntroPj title="Legales" />
      </div>
           <div className="snap-section">
        <LegalesPJ />
      </div>
          <div className="snap-section">
        <LegalsFormatsPJ />
      </div>
         <div className="snap-section">
        <LegalsScreensPJ />
      </div>

         {/* 05. Visuales */}
      <div className="snap-section" id="PJ-visuales">
        <SectionIntroPj title="Visuales" />
      </div>
        <div className="snap-section">
        <VisualsPJ />
      </div>




    </>
  );
}