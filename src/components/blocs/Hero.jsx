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
                <h1 data-aos="fade-up" data-aos-delay="300">Lorem ipsum dolums sit amet</h1>
                <p data-aos="fade-up" data-aos-delay="400">
                    With Wedding  WordPress Theme you will have everything you need to create 
                    a memorable  and enchanting online presence. Start create your dream wedding site
                    today with this amazing promotion ! Price will change in :
                </p>
                <Contador/>
                <Botao label="💐 Nos conheça melhor" className="primary" link="#sobre"/>
            </div>
        </section>
    );
}
export default Hero;