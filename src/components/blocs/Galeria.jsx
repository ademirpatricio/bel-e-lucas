function Galeria(){
    return(
        <section id="galeria">
            <div className="container w-80">
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-1.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-2.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-3.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-4.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-5.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-6.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-7.webp`} />
                <img className='item' src={`${import.meta.env.BASE_URL}images/casal-galeria/img-8.webp`} />
            </div>
        </section>
    );
}
export default Galeria;