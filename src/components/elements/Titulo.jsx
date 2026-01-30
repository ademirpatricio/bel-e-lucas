import tituloIcone from '../../assets/images/titulo-ic.svg'; 

function Titulo({ titulo, className = "" }){
    return(
        <div className={`titulo ${className}`}>
            <img className="icone" src={tituloIcone}/>
            <h4>{titulo}xx</h4>
        </div>
    );
}
export default Titulo;