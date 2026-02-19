import Botao from "../elements/Botao";

function Continuacao(){
    return(
        <section id="continuacao">
            <div className="container w-80 two-columns">

                {/* Coluna */}
                <div className="column">
                    <img src={`${import.meta.env.BASE_URL}images/continuacao-img-1.webp`} />
                </div>

                {/* Coluna */}
                <div className="column">
                    <h3>
                        Dois caminhos diferentes que se encontraram 
                        no tempo certo e decidiram seguir como um só
                    </h3>
                    <p>
                        Entre coincidências que pareciam destino e escolhas 
                        feitas com o coração, descobrimos que o amor é, acima de 
                        tudo, parceria. Construímos nossa história com base no 
                        diálogo, no cuidado diário e na certeza de que juntos 
                        somos mais fortes, mais leves e mais felizes — prontos 
                        para transformar sonhos em planos e planos em uma vida 
                        inteira compartilhada. 💛 
                    </p>
                    <Botao label="👨‍🦰👩🏽‍🦰🧑🏽👩🏻‍🦳 Nossos padrinhos" className="primary" link="#padrinhos"/>
                </div>
            </div>
        </section>
    );
}
export default Continuacao;