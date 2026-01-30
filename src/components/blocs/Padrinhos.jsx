import Titulo from "../elements/Titulo";

function Padrinhos(){
    return(
        <section id="padrinhos">
            <div className="container">
                <Titulo titulo="Nossos Padrinhos Queridos"/>
                <h3>Que felicidade tê-los conosco neste momento</h3>

                <div className="galeriaPadrinhos w-80">
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/1.webp`} />
                        <p>Nome do Padrinho</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/2.webp`} />
                        <p>Nome da Madrinha</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/3.webp`} />
                        <p>Nome do Padrinho</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/4.webp`} />
                        <p>Nome da Madrinha</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/5.webp`} />
                        <p>Nome do Padrinho</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/6.webp`} />
                        <p>Nome da Madrinha</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/7.webp`} />
                        <p>Nome do Padrinho</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/8.webp`} />
                        <p>Nome da Madrinha</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/9.webp`} />
                        <p>Nome do Padrinho</p>
                    </div>
                    {/* Padrinho */}
                    <div className="padrinho">
                        <img src={`${import.meta.env.BASE_URL}images/padrinhos-galeria/10.webp`} />
                        <p>Nome da Madrinha</p>
                    </div>
                </div>

            </div>
            
        </section>
    );
}
export default Padrinhos;