// src/pages/SectionRappiCuenta.jsx
import LogoConstructionAccount from "../components/RappiCuenta/01_Logo/01_LogoConstructionAccount.jsx";
import LogoCobrandingAccount from "../components/RappiCuenta/01_Logo/02_LogoCobrandingAccount.jsx";
import LogoIncorrectAccount from "../components/RappiCuenta/01_Logo/03_LogoIncorrectAccount.jsx";
import VisualElementsRC from "../components/RappiCuenta/02_VisualElements/01_VisualElementsRC.jsx";
import ShootingTemplate from "../components/RappiCuenta/02_VisualElements/02_ShootingTemplate.jsx";
import IntroRappiCuenta from "../components/RappiCuenta/IntroRappiCuenta.jsx";
import ProductAccount from "../components/RappiCuenta/ProductAccount.jsx";
import SectionIntroLight from "../components/RappiCuenta/SectionIntroLight.jsx";
import VisualDosDontsRC from "../components/RappiCuenta/02_VisualElements/03_VisualDontsRC.JSX";
import VisualLegalesRC from "../components/RappiCuenta/03_Legales/01_VisualLegalesRC.jsx";

// Imagenes
import collageNatural from "../assets/imgs/RappiCuenta/Collage_1.png";
import paletteNatural from "../assets/imgs/RappiCuenta/Paleta_RC_Natural.png";
import collageContexto from "../assets/imgs/RappiCuenta/Collage_2.png";
import paletteContexto from "../assets/imgs/RappiCuenta/Paleta_RC_2.png";
import collageNegocio from "../assets/imgs/RappiCuenta/Collage_3.png";
import paletteNegocio from "../assets/imgs/RappiCuenta/Paleta_RC_3.png";
import PhotoDosDontsCommerce from "../components/RappiCuenta/02_VisualElements/04_PhotoDosDontsCommerce.jsx";
import LegalsFormatsAccount from "../components/RappiCuenta/03_Legales/02_LegalsFormatsAccount.jsx";
import LegalsScreensAccount from "../components/RappiCuenta/03_Legales/03_LegalsScreensAccount.jsx";
import VisualsAccount from "../components/RappiCuenta/04_Visuales/01_Visuales.jsx";
import StickersAccount from "../components/RappiCuenta/04_Visuales/02_StickersRC.jsx";
import LogoDontsDoCuenta from "../components/RappiCuenta/01_Logo/04_LogoDontsDoCuenta.jsx";
import CobrandingDosDontsAccount from "../components/RappiCuenta/01_Logo/05_CobrandingDosDontsAccount.jsx";


export default function SectionRappiCuenta() {
  const linkGeneral = "https://drive.google.com/drive/u/0/folders/1Tey4tCFp3ooeiJdcyH6H4WHrztZXDlDK";
  const linkNegocio = "https://drive.google.com/drive/folders/1Z5b_ZdHTGdiynN5stNRaFMcgTOGG-Ssm";

  return (
    <>
      {/* 00. INTRO RAPPICUENTA (Todo en uno: Cards + Título) */}
      <div className="snap-section" id="cuenta-intro">
        <IntroRappiCuenta />
      </div>

      {/* 01. INTRO RAPPICUENTA */}
      <div className="snap-section">
        <ProductAccount />
      </div>

      {/* 02. Logotipo */}
      <div className="snap-section" id="cuenta-logo">
        <SectionIntroLight title="Logotipo" label="02 Producto RappiCuenta" />
      </div>
      {/* 02.1 Logotipo */}
      <div className="snap-section">
        <LogoConstructionAccount />
      </div>
      {/* 02.2 Logotipo */}
      <div className="snap-section">
        <LogoCobrandingAccount />
      </div>

      {/* 02.3 Logotipo */}
      <div className="snap-section">
        <LogoIncorrectAccount />
      </div>
          {/* 02.4 Logotipo */}
      <div className="snap-section">
        <LogoDontsDoCuenta />
      </div>
            {/* 02.5 Logotipo */}
      <div className="snap-section">
        <CobrandingDosDontsAccount/>
      </div>

      {/* 03. Elementos Visuales */}
      <div className="snap-section" id="cuenta-visuals">
        <SectionIntroLight title="Elementos Visuales" label="02 Producto RappiCuenta" />
      </div>
      {/* 03.1 Elementos Visuales */}
      <div className="snap-section">
        <VisualElementsRC />
      </div>
  

      {/* 04. Elementos Visuales */}
      <div className="snap-section" id="cuenta-fotography">
        <SectionIntroLight title="Fotografía" label="02 Producto RappiCuenta" />
      </div>

      {/* 04.1 Fotografia */}
      <div className="snap-section">
        <ShootingTemplate
          collageImage={collageNatural} // Importa tu imagen
          paletteImage={paletteNatural} // Importa tu paleta
          captionContent={<>Shooting para <strong>RappiCuenta persona natural</strong></>}
          downloadUrl={linkGeneral}
        />
      </div>

      <div className="snap-section">
        <ShootingTemplate
          collageImage={collageContexto}
          paletteImage={paletteContexto}
          captionContent={<>Shooting para <strong>RappiCuenta persona natural - Contexto</strong></>}
        />
      </div>

      <div className="snap-section">
        <ShootingTemplate
          collageImage={collageNegocio}
          paletteImage={paletteNegocio}
          captionContent={<>Shooting para <strong>RappiCuenta persona natural con negocio</strong></>}
          downloadUrl={linkNegocio}
        />
      </div>

      {/* 04.2 Dos Dont */}
      <div className="snap-section">
        <VisualDosDontsRC />
      </div>
      {/* 04.3 Dos Dont */}
      <div className="snap-section">
        <PhotoDosDontsCommerce />
      </div>

      {/* 05. Legales */}
      <div className="snap-section" id="cuenta-legales">
        <SectionIntroLight title="Legales" label="02 Producto RappiCuenta" />
      </div>
      {/* 05.1 Legales */}
      <div className="snap-section">
        <VisualLegalesRC />
      </div>

      {/* 05.2 Legales */}
      <div className="snap-section">
        <LegalsFormatsAccount />
      </div>
         {/* 05.3 Legales */}
      <div className="snap-section">
        <LegalsScreensAccount />
      </div>

          {/* 06. Visuales */}
      <div className="snap-section" id="cuenta-visuales">
        <SectionIntroLight title="Visuales" label="02 Producto RappiCuenta" />
      </div>
      {/* 06.1 Visuales*/}
      <div className="snap-section">
        <VisualsAccount />
      </div>
          <div className="snap-section">
        <StickersAccount />
      </div>


    </>
  );
}