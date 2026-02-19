import Contador from '../elements/Contador';
import Botao from '../elements/Botao';

function Hero(){
    return(
        <section id="hero" data-aos="fade-in">
            <div className="container w-50">
                <img 
                className="logo"
                src={`${import.meta.env.BASE_URL}images/logo.svg`}
                data-aos="fade-up"
                data-aos-delay="200"
                />
                <h1 data-aos="fade-up" data-aos-delay="300">De todas as histórias que poderíamos viver, escolhemos viver a nossa — juntos.</h1>
                <p data-aos="fade-up" data-aos-delay="400">
                Criamos este espaço com muito carinho para compartilhar com você cada detalhe do nosso grande dia.
                Estamos contando os dias para celebrar o amor ao lado das pessoas que fazem parte da nossa história.
                </p>
                <Contador/>
                <Botao label="💐 Nos conheça melhor" className="primary" link="#sobre"/>
            </div>
        </section>
    );
}
export default Hero;