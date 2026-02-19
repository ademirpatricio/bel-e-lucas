import { useState, useEffect } from "react";

function Header() {

    const [menuAberto, setMenuAberto] = useState(false);
    const [scrollAtivo, setScrollAtivo] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 50) {
          setScrollAtivo(true);
        } else {
          setScrollAtivo(false);
        }
      };
    
      window.addEventListener("scroll", handleScroll);
    
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []);

    // Início do menu
    return (
        <header className={scrollAtivo ? "header ativo" : "header"}>

	        <nav className={`nav ${menuAberto ? "open": ""}`}>
                <a href="#hero" onClick={() => setMenuAberto(!menuAberto)}>Início</a>
                <a href="#sobre" onClick={() => setMenuAberto(!menuAberto)}>Sobre o casal</a>
                <a href="#padrinhos" onClick={() => setMenuAberto(!menuAberto)} >Nossos Padrinhos</a>
                <a href="#local" onClick={() => setMenuAberto(!menuAberto)} >Local</a>
                <a href="#" onClick={() => setMenuAberto(!menuAberto)}>Lista de Presentes</a>
                <a href="#cta" onClick={() => setMenuAberto(!menuAberto)}>Confirme sua Presença</a>
            </nav>
            <button
                className="menu-toggle" onClick={() => setMenuAberto(!menuAberto)}
                aria-label="Abrir menu">☰
            </button>
        </header>
    );
}

export default Header;
                         