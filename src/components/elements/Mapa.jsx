function Mapa() {
    return (
      <div style={{ width: "100%", height: "450px" }}>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.2047660371722!2d-34.98271118903676!3d-7.977776079505057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab1093da6ebdd9%3A0x9db931a150487f6d!2sSal%C3%A9m%20-%20Espa%C3%A7o%20para%20eventos!5e0!3m2!1spt-BR!2sbr!4v1769438949272!5m2!1spt-BR!2sbr"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa"
        />
      </div>
    );
  }
  
  export default Mapa;
  
