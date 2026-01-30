import Titulo from "../elements/Titulo";
import Mapa from "../elements/Mapa";
import Botao from "../elements/Botao";

function Local(){
    return(
        <section id="local">
            <div className="container w-50 center">
                <Titulo titulo="Onde e quando será o nosso Casamento"/>
                <h2>28 de Setembro de 2026</h2>
                <p>
                    Aguardamos vocês, às 15h, do domingo (16) de março de 2025! 
                    A cerimônia e a recepção serão realizadas no Salém – Espaço 
                    para Eventos, em Aldeia.
                </p>
                <p className="destaque">Ah, não atrase. A noiva será muito pontual!</p>
                <img className='mb-30' src={`${import.meta.env.BASE_URL}images/local-img-1.webp`} />
                <Mapa/>
                <Botao label="Lista de presentes" className="secondary mt-30" link="#"/>
            </div>

            <div className="local-galeria">
                <img className='item' src={`${import.meta.env.BASE_URL}images/local-galeria/1.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/local-galeria/2.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/local-galeria/3.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/local-galeria/4.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/local-galeria/5.webp`} />
            </div>

        </section>
    );
}
export default Local;