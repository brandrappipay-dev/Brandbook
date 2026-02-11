// src/pages/SectionRappiPrestamos.jsx

import IntroRappiPrestamo from "../components/RappiPrestamos/00_Intro/01_IntroRappiPrestamos.jsx";
import ProductPrestamo from "../components/RappiPrestamos/00_Intro/02_ProductPrestamo.jsx";
import VisualElementsPrestamo from "../components/RappiPrestamos/00_Intro/03_VisualElementsPrestamo.jsx";
import SectionIntroPrestamo from "../components/RappiPrestamos/00_Intro/00_SectionIntroPrestamo.jsx";
import LogotypePrestamo from "../components/RappiPrestamos/01_Logotipo/01_LogotypePrestamo.jsx";
import LogoCobrandingPrestamo from "../components/RappiPrestamos/01_Logotipo/02_LogoCobrandingPrestamo.jsx";
import LogoDontsDoPrestamo from "../components/RappiPrestamos/01_Logotipo/03_LogoDontsDoPrestamo.jsx";
import ShootingDontsDoPrestamo from "../components/RappiPrestamos/03_Fotografia/03_ShootingDontsDoPrestamo.jsx";
import CobrandingDontsDoPrestamo from "../components/RappiPrestamos/01_Logotipo/04_CobrandingDontsDoPrestamo.jsx";
import ElementosVPrestamo from "../components/RappiPrestamos/02_ElementosVisuales/01_ElementosVPrestamos.jsx";
import ShootingPrestamo from "../components/RappiPrestamos/03_Fotografia/01_ShootingPrestamo.jsx";
import ShootingContextoPrestamo from "../components/RappiPrestamos/03_Fotografia/02_ShootingContextoPrestamo.jsx";
import IntroAliadosPrestamo from "../components/RappiPrestamos/00_Intro/04_IntroAliadosPrestamo.jsx";
import ProductAliadosPrestamo from "../components/RappiPrestamos/00_Intro/05_ProductAliadosPrestamo.jsx";
import LogoAliadosPrestamo from "../components/RappiPrestamos/01_Logotipo/05_LogoAliadosPrestamo.jsx";
import CobrandingAliadosPrestamo from "../components/RappiPrestamos/01_Logotipo/06_CobrandingAliadosPrestamo.jsx";
import LogoDontsAliadosPrestamo from "../components/RappiPrestamos/01_Logotipo/07_LogoDontsAliados.jsx";
import IconografiaPrestamoAliados from "../components/RappiPrestamos/02_ElementosVisuales/02_ElementosVAliados.jsx";
import ShootingAliados from "../components/RappiPrestamos/03_Fotografia/04_ShootingAliados.jsx";
import ShootingAliados2 from "../components/RappiPrestamos/03_Fotografia/05_ShootingAliados2.jsx";
import LegalsPrestamo from "../components/RappiPrestamos/04_Legales/01_Legales_RappiPrestamos.jsx";
import LegalsFormatsPrestamo from "../components/RappiPrestamos/04_Legales/02_LegalesFormatosPrestamos.jsx";
import LegalsScreensPrestamo from "../components/RappiPrestamos/04_Legales/03_Legales_Screens_Prestamos.jsx";
import VisualesPrestamo from "../components/RappiPrestamos/05_Visuales/01_VisualesPrestamos.jsx";
import VisualesPrestamoAliados2 from "../components/RappiPrestamos/05_Visuales/02_VisualesPrestamos2.jsx";

export default function SectionRappiCuentaPJ() {
  return (
    <>
      {/* 00. INTRO (Lluvia de monedas) */}
      <div className="snap-section" id="RP-intro">
        <IntroRappiPrestamo />
      </div>

      {/* 01. PRODUCTO */}
      <div className="snap-section">
        <ProductPrestamo />
      </div>

      {/* 02. ELEMENTOS VISUALES */}
      <div className="snap-section">
        <VisualElementsPrestamo />
      </div>

      {/* 03. TÍTULO LOGOTIPO*/}
      <div className="snap-section" id="RP-logo">
        <SectionIntroPrestamo title="Logotipo" />
      </div>

      {/* 03.1 Logotipo*/}
      <div className="snap-section">
        <LogotypePrestamo />
      </div>
      {/* 03.1 Logotipo*/}
      <div className="snap-section">
        <LogoCobrandingPrestamo />
      </div>
      {/* 03.2 Logotipo*/}
      <div className="snap-section">
        <LogoDontsDoPrestamo />
      </div>
      {/* 03.3 Logotipo*/}
      <div className="snap-section">
        <CobrandingDontsDoPrestamo />
      </div>
      {/* 04. Elementos Visuales*/}
      <div className="snap-section" id="RP-visuals">
        <SectionIntroPrestamo title="Elementos Visuales" />
      </div>

      {/* 04.1 Elementos Visuales */}
      <div className="snap-section">
        <ElementosVPrestamo />
      </div>

      {/* 05. Fotografía*/}
      <div className="snap-section" id="RP-fotography">
        <SectionIntroPrestamo title="Fotografía" />
      </div>

      {/* 05.1 Elementos Visuales */}
      <div className="snap-section">
        <ShootingPrestamo />
      </div>
      {/* 05.2 Elementos Visuales */}
      <div className="snap-section">
        <ShootingContextoPrestamo />
      </div>


      {/* 05.3 Fotografía*/}
      <div className="snap-section">
        <ShootingDontsDoPrestamo />
      </div>

      {/* 06 Aliados*/}


      <div className="snap-section" id="RP-aliados">
        <IntroAliadosPrestamo />
      </div>
      {/* 06.1 Aliados*/}
      <div className="snap-section">
        <ProductAliadosPrestamo />
      </div>
      {/* 07 Aliados Logo*/}
      <div className="snap-section" id="RPA-logo">
        <SectionIntroPrestamo title="Logotipo" />
      </div>


      <div className="snap-section">
        <LogoAliadosPrestamo />
      </div>
      <div className="snap-section">
        <CobrandingAliadosPrestamo />
      </div>
      <div className="snap-section">
        <LogoDontsAliadosPrestamo />
      </div>

      {/* 08. Elementos Visuales*/}
      <div className="snap-section" id="RPA-visuals">
        <SectionIntroPrestamo title="Elementos Visuales" />
      </div>
      <div className="snap-section">
        <IconografiaPrestamoAliados />
      </div>


      {/* 09. Fotografía*/}
      <div className="snap-section" id="RPA-fotography">
        <SectionIntroPrestamo title="Fotografía" />
      </div>

      <div className="snap-section">
        <ShootingAliados />
      </div>
      <div className="snap-section">
        <ShootingAliados2 />
      </div>

      {/* 10. Legales*/}
      <div className="snap-section" id="RPA-legales">
        <SectionIntroPrestamo title="Legales" />
      </div>

      <div className="snap-section">
        <LegalsPrestamo />
      </div>
      <div className="snap-section">
        <LegalsFormatsPrestamo />
      </div>
      <div className="snap-section">
        <LegalsScreensPrestamo />
      </div>
      {/* 11. Visuales*/}
      <div className="snap-section" id="RPA-visuales">
        <SectionIntroPrestamo title="Visuales" />
      </div>
       <div className="snap-section">
        <VisualesPrestamo />
      </div>
    <div className="snap-section">
        <VisualesPrestamoAliados2 />
      </div>

    </>
  );
}