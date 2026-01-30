import Header from './components/blocs/Header';
import Hero from './components/blocs/Hero';
import Sobre from './components/blocs/Sobre';
import Historia from './components/blocs/Historia';
import Continuacao from './components/blocs/Continuacao';
import Galeria from './components/blocs/Galeria';
import Padrinhos from './components/blocs/Padrinhos';
import Local from './components/blocs/Local';
import CTA from './components/blocs/Cta';

function App(){
  return(
    <div className='app'>
      <Header/>
      <Hero/>
      <Sobre/>
      <Galeria/>
      <Historia/>
      <Continuacao/>
      <Padrinhos/>
      <Local/>
      <CTA/>
    </div>
  );
}

export default App;