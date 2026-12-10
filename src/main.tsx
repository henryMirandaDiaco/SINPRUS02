import { createRoot } from 'react-dom/client'

import { RnvErrorPage } from './01.dynasty/components/UI/molecules'
import { RnvIniProvider } from './01.dynasty/context/RnvInicializa/RnvIniProvider';
import { DataRenuevo } from './01.dynasty/constants/RnvSerialSession'

import { SINPRUS02 } from './02.SINPRUS02/SINPRUS02'

import 'animate.css';
import './01.dynasty/sass/dynasty.scss';
import './web.config.react.mf.css'

const ConfigRenuevo = document.getElementById("SINPRUS02")?.dataset.configcss;

const linkStyle = document.createElement('link');
linkStyle.rel = "stylesheet";
linkStyle.type = "text/css"
linkStyle.href = ConfigRenuevo!;
document.head.appendChild(linkStyle)

createRoot(document.getElementById(import.meta.env.VITE_APP)!).render(
  DataRenuevo ?
    (<RnvIniProvider>
      <SINPRUS02 renuevo={DataRenuevo} />
    </RnvIniProvider>) :
    (<RnvErrorPage />)
)

// createRoot(document.getElementById('SINPRUS02')!).render(
//     <StrictMode>
//         {
//             DataRenuevo 
//             ? <SINPRUS02 renuevo={DataRenuevo} />
//             : <RnvErrorPage />
//         }
//     </StrictMode>,
// )

