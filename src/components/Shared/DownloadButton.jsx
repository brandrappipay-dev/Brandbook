import "./downloadButton.css";
// Icono de descarga (puedes usar un SVG directo aquí para no depender de imágenes externas)
const DownloadIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 16L12 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 12L12 16L16 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M4 20H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function DownloadButton({ url, theme = "light", className = "", label = "Descargar" }) {
  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`rp-download-btn rp-download-btn--${theme} ${className}`}
    >
      <span>{label}</span>
      <div className="rp-download-icon">
        <DownloadIcon />
      </div>
    </a>
  );
}