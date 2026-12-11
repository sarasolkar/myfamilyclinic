import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import logo from '../../assets/Footer/logo1.png'
import './footer.css';
import { FiPhone, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
function Footer(){
    return(
        <>
        <div className="footer">
            <div className="f1">
                <div className="f1-info">
                    <p className="miniheader1">
                    MY FAMILY CLINIC
                    </p>
                    <p className="mainheader1">
                        We're Here When You Need to Get<br></br> in Touch
                    </p>
                    <p className="subheader3">
                        Find our clinic in Vikhroli East or contact us to enquire about <br></br>an appointment.
                    </p>
                </div>
                <div className="f1-buttons">
                    <button className="req">Request an Appointment</button>
                    <button className="cn">Call Now</button>
                    <button className="wu">WhatsApp Us</button>
                </div>
                
            </div>
            <hr className="hr-footer"></hr>
            <div className="f2">
                <div className="f2-indi-div1">
                    <img src={logo}></img>
                    <p className="f2-text">
                        Dental Care · Physiotherapy · Men's Health<br></br> & Wellness
                    </p>
                </div>

                <div className="f2-indi-div2">
                    <p className="f2-header">Visit Our Clinic</p>
                    <FiMapPin />
                    <p className="f2-text">
                        Opp. Shakuntala Hospital,<br></br> Tagore Nagar-1, Vikhroli (East),<br></br> Mumbai, Maharashtra 400083, India.
                    </p>
                    <button className="getdirection">Get Directions  ➜</button>
                </div>

                <div className="f2-indi-div3">
                    <p className="f2-header">Call & Message</p>
                    <a href="tel:9320846211" className="f2-link">
                        <FiPhone />
                        9320846211
                    </a>
                    <a href="https://wa.me/919320846211" target="_blank" rel="noreferrer" className="f2-link">
                        <FaWhatsapp />
                        WhatsApp Us
                    </a>
                </div>
                <div className="f2-indi-div4">
                    <div className="f2-header">Clinic Hours</div>
                    <p className="f2-text">Monday-Saturday: 10 AM-10 PM<br></br>Sunday: 10 AM–2 PM</p>
                </div>

            </div>
            <hr></hr>
            <div className="f3">
                <div className="trademark">
                    <p className="trademark-text">© 2026 My Family Clinic. All rights reserved.</p>
                    <a href="" className="trademark-text">Privacy Policy</a>
                </div>   
            </div>
        </div>
        </>
    );
}

export default Footer