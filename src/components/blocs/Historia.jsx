import Titulo from "../elements/Titulo";

function Historia(){
    return(
        <section id="historia">
            <div className="container">
                <Titulo titulo="Nossa História"/>
                <h3>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
                    sed do eiusmod  tempor incididunt ut labore et dolore.
                </h3>
                <div className="two-columns">
                    {/*<img className="mb-50" src="./src/assets/images/historia-img-1.webp"/>*/}
                    <img className="mb-50" src={`${import.meta.env.BASE_URL}images/historia-img-1.webp`} />
                    <img className="mb-50" src={`${import.meta.env.BASE_URL}images/historia-img-2.webp`} />
                </div>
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
            </div>
        </section>
    );
}
export default Historia;