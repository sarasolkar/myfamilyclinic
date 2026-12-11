import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './Hero.css';
import phone from '../../assets/Hero/phone.svg'
import whatsapp from '../../assets/Hero/whatsapp.svg'
import prof1 from '../../assets/Hero/prof1.svg'
import prof2 from '../../assets/Hero/prof2.svg'
import prof3 from '../../assets/Hero/prof3.svg'
import prof4 from '../../assets/Hero/prof4.svg'
import prof5 from '../../assets/Hero/prof5.svg'
import BookingForm  from "./Form/form";
function Hero(){
    return(
        <>
        <section className="herosection">
            
            <div className="information">
                <div className="summary-info-hero">
                    <p className="summary-info-hero-text">MY FAMILY CLINIC · VIKHROLI EAST</p>
                </div>
                <p className="text-summary-hero">Complete Family Healthcare, All Under One Roof</p>
                <p className="text-mini-sum1-hero">Trusted Dental Care, Physiotherapy & Wellness in Vikhroli East</p>
                <p className="text-mini-sum2-hero">Quality healthcare for you and your family, delivered  with personal attention, experienced doctor and a patient-first approach.</p>
                <div className="buttons">
                    <button className="call-now-button">
                    <div className="call-now-button-div">
                        <img src={phone}></img>
                        <p>Call Now</p>
                    </div>
                </button>
                <button className="wa-button">
                    <div className="wa-div">
                        <img src={whatsapp}></img>
                        <p>WhatsApp Us</p>
                    </div>
                </button>
                </div>
                <div className="review-div">
                     <div className="review-container">
                        <img src={prof1} className="avatar" />
                        <img src={prof2} className="avatar" />
                        <img src={prof3} className="avatar" />
                        <img src={prof4} className="avatar" />
                        <img src={prof5} className="avatar" />
                    </div>
                    <div className="review-link">
                        <a href="">Read Our Google Reviews ➜</a>

                    </div>
                </div>
            </div>
             <BookingForm></BookingForm>

          
                   
        </section>
        </>

    );
}

export default Hero;