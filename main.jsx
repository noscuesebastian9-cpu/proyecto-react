import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Formulario from "./src/lecciones/formulario/formulario.jsx";
import "./src/lecciones/formulario/formulario.estilo.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
<StrictMode>
    <div className="formulario-pagina">
    <Formulario />
    </div>
</StrictMode>,
);