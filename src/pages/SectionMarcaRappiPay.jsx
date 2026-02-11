// src/pages/SectionMarcaRappiPay.jsx

// --- IMPORTS DE LA SECCIÓN 01 ---
import BrandIdentity from "../components/Intro/01_Identity/BrandIdentity.jsx";
import BrandTool from "../components/Intro/01_Identity/brandtool.jsx";
import BrandPromise from "../components/Intro/01_Identity/BrandPromise.jsx";
import BrandBeliefs from "../components/Intro/01_Identity/brandBeliefs.jsx";
import BrandArchetype from "../components/Intro/01_Identity/brandArchetype.jsx";
import BrandProducts from "../components/Intro/01_Identity/brand_Products.jsx";

import SectionIntro from "../components/Intro/SeccionIntro.jsx";

import LogoConstruction from "../components/Intro/02_Logo/logoConstruction.jsx";
import LogoCobranding from "../components/Intro/02_Logo/logoCobranding.jsx";
import LogoIncorrect from "../components/Intro/02_Logo/logoIncorrect.jsx";

import VisualColorPalette from "../components/Intro/03_VisualElements/Palette.jsx";
import PaletteDetails from "../components/Intro/03_VisualElements/PaletteDetails.jsx";
import PaletteDosDonts from "../components/Intro/03_VisualElements/PaletteDonts.jsx";

import VisualPhotography from "../components/Intro/04_Fotography/Visualfotography.jsx";
import VisualContext from "../components/Intro/04_Fotography/VisualContext.jsx";
import PhotoDosDonts from "../components/Intro/04_Fotography/PhotoDosDonts.jsx";

import VisualTypography from "../components/Intro/05_Typography/Visualtypography.jsx";

import VisualIllustration from "../components/Intro/06_Ilustration/VisualIlustration.jsx";
import VisualIllustrationTypes from "../components/Intro/06_Ilustration/VisualIlustrationTypes.jsx";
import VisualIllustrationContexts from "../components/Intro/06_Ilustration/VisualIllustrationContext.jsx";
import VisualSingleApp from "../components/Intro/06_Ilustration/VisualSingleApp.jsx";
import VisualIconography from "../components/Intro/06_Ilustration/VisualIconography.jsx";
import VisualIconographyCategories from "../components/Intro/06_Ilustration/VisualIconographyCategories.jsx";

import VisualLegales from "../components/Intro/07_Legales/VisualLegales.jsx";
import VisualLegalesFormats from "../components/Intro/07_Legales/VisualLegalesFormats.jsx";
import VisualLegalesScreens from "../components/Intro/07_Legales/VisualLegalesScreens.jsx";

import VisualMockupOutdoor from "../components/Intro/08_Visuales/VisualMockupOutdoor.jsx";
import VisualMockupMobile from "../components/Intro/08_Visuales/VisualMockupMobile.jsx";
import VisualProductUniverse from "../components/Intro/08_Visuales/VisualProductUniverse.jsx";
import CobrandingDonts from "../components/Intro/02_Logo/CobrandingDonts.jsx";

export default function SectionMarcaRappiPay() {
  return (
    <>
      {/* 2. QUÉ SOMOS */}
      <div id="brand-identity" className="snap-section">
        <BrandIdentity />
      </div>
      <div id="brand-promise" className="snap-section">
        <BrandPromise />
      </div>
      <div className="snap-section">
        <BrandTool />
      </div>
      <div className="snap-section">
        <BrandBeliefs />
      </div>
      <div className="snap-section">
        <BrandArchetype />
      </div>
      <div className="snap-section">
        <BrandProducts />
      </div>

      {/* 7. LOGOTIPO */}
      <div className="snap-section" id="brand-logo">
        <SectionIntro title="Logotipo" label="01 Marca RappiPay" />
      </div>
      <div className="snap-section">
        <LogoConstruction />
      </div>
      <div className="snap-section">
        <LogoCobranding />
      </div>

      <div className="snap-section">
        <LogoIncorrect />
      </div>
      <div className="snap-section">
        <CobrandingDonts />
      </div>

      {/* 8. ELEMENTOS VISUALES */}
      <div className="snap-section" id="brand-visuals">
        <SectionIntro title="Elementos Visuales" label="01 Marca RappiPay" />
      </div>
      <div className="snap-section">
        <VisualColorPalette />
      </div>
      <div className="snap-section">
        <PaletteDetails />
      </div>
      <div className="snap-section">
        <PaletteDosDonts />
      </div>

      {/* 9 FOTOGRAFÍA */}
      <div className="snap-section" id="brand-fotography">
        <SectionIntro title="Fotografía" label="01 Marca RappiPay" />
      </div>
      <div className="snap-section">
        <VisualPhotography />
      </div>
      <div className="snap-section">
        <VisualContext />
      </div>
      <div className="snap-section">
        <PhotoDosDonts />
      </div>

      {/* 10 TIPOGRAFÍA */}
      <div className="snap-section" id="brand-typography">
        <SectionIntro title="Tipografía" label="01 Marca RappiPay" />
      </div>
      <div className="snap-section">
        <VisualTypography />
      </div>

      {/* 11 ILUSTRACIÓN / ICONOGRAFÍA */}
      <div className="snap-section" id="brand-ilustration">
        <SectionIntro title="Ilustración / Iconografía" label="01 Marca RappiPay" />
      </div>
      <div className="snap-section">
        <VisualIllustration />
      </div>
      <div className="snap-section">
        <VisualIllustrationTypes />
      </div>
      <div className="snap-section">
        <VisualIllustrationContexts />
      </div>
      <div className="snap-section">
        <VisualSingleApp />
      </div>
      <div className="snap-section">
        <VisualIconography />
      </div>
      <div className="snap-section">
        <VisualIconographyCategories />
      </div>

      {/* 12 LEGALES */}
      <div className="snap-section" id="brand-legales">
        <SectionIntro title="Legales" label="01 Marca RappiPay" />
      </div>
      <div className="snap-section">
        <VisualLegales />
      </div>
      <div className="snap-section">
        <VisualLegalesFormats />
      </div>
      <div className="snap-section">
        <VisualLegalesScreens />
      </div>

      {/* 13 VISUALES */}
      <div className="snap-section" id="brand-visuales">
        <SectionIntro title="Visuales" label="01 Marca RappiPay" />
      </div>
      <div className="snap-section">
        <VisualMockupOutdoor />
      </div>
      <div className="snap-section">
        <VisualMockupMobile />
      </div>
      <div className="snap-section">
        <VisualProductUniverse />
      </div>
    </>
  );
}