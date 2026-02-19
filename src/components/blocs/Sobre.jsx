import Titulo from "../elements/Titulo";
import Botao from "../elements/Botao";

function Sobre(){
    return(
        <section id="sobre">
            <div className="container w-70 two-columns">

                {/* Coluna */}
                <div className="column">
                    <Titulo titulo="Sobre o Casal"/>
                    <h3>
                        Tudo começou de forma simples — uma conversa 
                        despretensiosa, um sorriso tímido e aquela sensação 
                        de que havia algo diferente no ar.
                    </h3>
                    <p>
                        Entre encontros, risadas e planos compartilhados, construímos 
                        uma parceria baseada em respeito, cumplicidade e muito amor. 
                        Aprendemos que amar é escolher todos os dias caminhar lado a 
                        lado, mesmo diante dos desafios. 
                    </p>
                    <p>
                        Hoje damos um novo passo, certos de que queremos 
                        continuar escrevendo essa história juntos, com fé, 
                        leveza e muitos sonhos.
                    </p>
                    <Botao label="👩‍❤️‍💋‍👨 Conheça nossa história" className="secondary" link="#historia"/>
                </div>
                
                {/* Coluna */}
                <div className="column">
                    <img className='mt-50' src={`${import.meta.env.BASE_URL}images/sobre-img-1.webp`} />
                </div>

            </div>
        </section>
    );
}
export default Sobre;