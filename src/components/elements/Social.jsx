import instagram from '../../assets/icons/instagram.svg'; 
import tiktok from '../../assets/icons/tiktok.svg'; 
import facebook from '../../assets/icons/facebook.svg'; 
import youtube from '../../assets/icons/youtube.svg'; 

function Social(){
    return(
        <div className='social mb-50'>
            <a href='#'><img src={instagram}/></a>
            <a href='#'><img src={tiktok}/></a>
            <a href='#'><img src={facebook}/></a>
            <a href='#'><img src={youtube}/></a>
        </div>
    );
}
export default Social;