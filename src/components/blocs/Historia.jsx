import Titulo from "../elements/Titulo";

function Historia(){
    return(
        <section id="historia">
            <div className="container">
                <Titulo titulo="Nossa História"/>
                <h3>
                    Estamos preparando cada detalhe com carinho 
                    para que seja um momento inesquecível.
                </h3>
                <div className="two-columns">
                    {/*<img className="mb-50" src="./src/assets/images/historia-img-1.webp"/>*/}
                    <img className="mb-50" src={`${import.meta.env.BASE_URL}images/historia-img-1.webp`} />
                    <img className="mb-50" src={`${import.meta.env.BASE_URL}images/historia-img-2.webp`} />
                </div>
                <p>
                    Nossa história começou de forma simples, quase despretensiosa — 
                    uma conversa que se estendeu mais do que o esperado, risadas que 
                    surgiram naturalmente e uma conexão que foi crescendo dia após dia. 
                    Entre encontros, descobertas e sonhos compartilhados, aprendemos 
                    que o amor está nos detalhes: no cuidado, no apoio silencioso e 
                    na escolha diária de caminhar lado a lado. 
                </p>
                <p>
                    Somos diferentes em muitos jeitos, mas iguais na vontade de 
                    construir uma vida leve, cheia de propósito e parceria. Hoje, 
                    celebramos não apenas o sentimento que nos une, mas a amizade, 
                    o respeito e a certeza de que queremos continuar escrevendo 
                    cada novo capítulo juntos. 💛 
                </p>
            </div>
        </section>
    );
}
export default Historia;