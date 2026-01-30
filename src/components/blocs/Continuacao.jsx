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
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
                        sed do eiusmod  tempor incididunt ut labore et dolore.
                    </h3>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod  
                        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim  
                        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea  
                        commodo consequat. 
                    </p>
                    <Botao label="👨‍🦰👩🏽‍🦰🧑🏽👩🏻‍🦳 Nossos padrinhos" className="primary" link="#padrinhos"/>
                </div>
            </div>
        </section>
    );
}
export default Continuacao;