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
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed 
                        do eiusmod  tempor incididunt ut labore et dolore.
                    </h3>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod  
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  
                        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  
                        commodo consequat. 
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod  
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  
                        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  
                        commodo consequat. 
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