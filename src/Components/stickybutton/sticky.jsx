import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './sticky.css';
function stickybutton(){
    return(
        <>
        <div className="sticky">
            <div className="contact-bar">
            <a href="tel:+919320846211" className="call-pill" aria-label="Call My Family Clinic">
                <FiPhone />
                <span>+91 9320846211</span>
            </a>

            <a
                href="https://wa.me/919320846211"
                target="_blank"
                rel="noreferrer"
                className="wa-circle"
                aria-label="Chat on WhatsApp"
            >
                <FaWhatsapp />
            </a>
        </div>
        </div>
        </>
    );
}

export default stickybutton;