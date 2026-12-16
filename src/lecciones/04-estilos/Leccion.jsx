import estilos from './estilos.module.css'

const estiloDestacado ={
    fontSize: '1.5rem',
    textTransform: 'uppercase'
}

export const Leccion =()=>{
    return (
        <>
        <h1>Estilos</h1>

        <h2>1. Archivos CSS (Recomendado)</h2>
        <p className={estilos.tarjeta}>Estilos desde un Archivo</p>
        
        <h2>2. Estilos en Linea</h2>
        <p style={{color:'orange'}}>Estilos en Linea</p>

        <h2>3. en un objeto</h2>
        <p style={estiloDestacado}>Estilo desde un objeto </p>
        </>
    )
}