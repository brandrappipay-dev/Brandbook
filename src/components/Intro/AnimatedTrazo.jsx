import React from 'react';

const AnimatedTrazo = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 788.12 1316.83" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Degradado con 3 paradas para crear el efecto de "onda" */}
        <linearGradient id="fluidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6168db">
            <animate 
              attributeName="offset" 
              values="-1; 1" 
              dur="3s" 
              repeatCount="indefinite" />
          </stop>
          <stop offset="50%" stopColor="#eac5ff">
            <animate 
              attributeName="offset" 
              values="-0.5; 1.5" 
              dur="3s" 
              repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#6168db">
            <animate 
              attributeName="offset" 
              values="0; 2" 
              dur="3s" 
              repeatCount="indefinite" />
          </stop>
        </linearGradient>

        <style>{`
          .trazo-path {
            fill: none;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-width: 108px;
            stroke: url(#fluidGrad);
            /* Sombra interna sutil para dar volumen de fluido */
            filter: drop-shadow(0px 0px 10px rgba(234, 197, 255, 0.3));
          }
        `}</style>
      </defs>
      <g>
        <path 
          className="trazo-path" 
          d="M343.16,1262.83c91.83-35.47,162.81-130.6,178.69-231.19,15.88-100.59-21.19-202.52-90.43-265.38-69.24-62.86-167.76-87.14-262.88-71.37-37.75,6.26-78.61,21.13-100.53,55.64-25.19,39.65-14.63,94.92,17.61,122.76,32.24,27.84,80.6,30.57,122.64,15.03,52.75-19.5,97.62-66.63,116.45-122.33,18.84-55.7,11.13-118.45-20-162.87-21.11-30.12-51.35-51.18-80.28-72.86-28.93-21.69-57.8-45.42-74.49-78.71-16.69-33.3-18.54-78.56,4.78-110.96,17.63-24.49,46.5-37.63,74.44-41.58,27.94-3.95,55.61.05,83.07,3.14,58.29,6.55,117.33,8.93,176.6,7.13,47.59-1.45,96.42-5.87,141.49-26.3,45.07-20.44,86.28-59.56,99.81-108.97,13.53-49.42-8.1-107.13-52.98-119.99"
        />
      </g>
    </svg>
  );
};

export default AnimatedTrazo;