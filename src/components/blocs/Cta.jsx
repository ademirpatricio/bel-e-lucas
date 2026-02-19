import Botao from '../elements/Botao';
import Social from '../elements/Social';

function CTA(){
    return(
        <section id="cta">
            <div className='container center w-50 flex flex-col'>
                <h3>Obrigado por fazer parte da nossa história.</h3>
                <p>
                    A contagem regressiva já começou…
                    Faltam poucos dias para o nosso “sim”!
                </p>
                <Botao label='📩 Nos deixe uma mensagem' className='edge' link="#"/>
                <img className="logo" src={`${import.meta.env.BASE_URL}images/logo.svg`} />
                <Social/>
                <p className='creditos'>@2025 Isabela & Lucas | Em desenvolvido com muito ❤️ por <a href='https://www.malabares.com.br/wedding' target='_blank'>Malabares MKT / Wedding</a></p>
            </div>
        </section>
    );
}
export default CTA;