import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Leccion } from './src/lecciones/04-estilos/Leccion.jsx' 
import './index.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Leccion />
    </StrictMode>,
)