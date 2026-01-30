import { useState, useEffect } from "react";

function Contador(){

    const dataCasamento = new Date("2026-09-05T20:00:00");

    const [tempo, setTempo] = useState({
        dias: 0,
        horas: 0,
        minutos: 0,
        segundos: 0,
    });

    useEffect(() => {
        const intervalo = setInterval(() => {
          const agora = new Date();
          const diferenca = dataCasamento - agora;
    
          if (diferenca <= 0) {
            clearInterval(intervalo);
            return;
          }
    
          const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
          const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
          const minutos = Math.floor((diferenca / (1000 * 60)) % 60);
          const segundos = Math.floor((diferenca / 1000) % 60);
    
          setTempo({ dias, horas, minutos, segundos });
        }, 1000);
    
        return () => clearInterval(intervalo);
    }, []);

    return(
        <div className="contador" data-aos="fade-up" data-aos-delay="500">
            <div className="meses">
                <h5>{tempo.dias}</h5>
                <span>dias</span>
            </div>
            <div className="dias">
                <h5>{tempo.horas}</h5>
                <span>horas</span>
            </div>
            <div className="minutos">
                <h5>{tempo.minutos}</h5>
                <span>minutos</span>
            </div>
            <div className="segundos">
                <h5>{tempo.segundos}</h5>
                <span>segundos</span>
            </div>
        </div>
    );
}
export default Contador;