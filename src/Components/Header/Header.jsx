import Logo from '../../assets/Header/Logo.svg'
import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './Header.css';
import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
function Header(){
    return(
        <>
        <header>
            <div className='navbar'>
                <img src={Logo} className='logo'></img>
                <div className='navbar-items'>
                <div className='location'>
                <IoLocationOutline color= "#087F83"
                    size="clamp(12px, 1.67vw, 24px)" ></IoLocationOutline><span>Vikhroli East,Mumbai</span>
                </div>
                <div className='telephone'>
                <IoCallOutline color= "#087F83"
                    size="clamp(12px, 1.67vw, 24px)"></IoCallOutline><span>+91 9320846211</span>
                </div>
                </div>
            </div>
            
        </header>
        </>
    );
}

export default Header;