import Botao from '../elements/Botao';
import Social from '../elements/Social';

function CTA(){
    return(
        <section id="cta">
            <div className='container center w-40'>
                <h3>Lorem ipsum dolums sit amet</h3>
                <p>With Wedding  WordPress Theme you will have everything you need to create a memorable</p>
                <Botao label='📩 Nos deixe uma mensagem' className='edge'/>
                <img className="logo" src={`${import.meta.env.BASE_URL}images/logo.svg`} />
                <Social/>
                <p className='creditos'>@2025 Isabela & Lucas | Em desenvolvido com muito ❤️ por <a href='https://www.malabares.com.br/wedding' target='_blank'>Malabares MKT / Wedding</a></p>
            </div>
        </section>
    );
}
export default CTA;