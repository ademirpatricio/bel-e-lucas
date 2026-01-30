function Botao({ label, link, className = "" }){
    return(
        <a href={link} className={`btn ${className}`} 
        data-aos="fade-up" data-aos-delay="200">{label}</a>
    );
}
export default Botao;