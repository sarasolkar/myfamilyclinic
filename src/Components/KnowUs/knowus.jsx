import d1 from '../../assets/KnowUs/d1.png'
import heartIcon from '../../assets/KnowUs/heartIcon.svg'
import userIcon from '../../assets/KnowUs/personIcon.svg'
import pinIcon from '../../assets/KnowUs/pinIcon.svg'
import phoneIcon from '../../assets/KnowUs/phoneIcon.svg'
import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './knowus.css';
function KnowUs(){
    return(
        <>
        <div className="gettoknowus">
            <img src={d1} className='doc-img'></img>
            <div className='know-us-div'>
                <p className='miniheader'>GET TO KNOW US</p>
                <p className='mainheader'>Your Trusted Neighbourhood Healthcare Centre Since 2009</p>
                <p className='subheader'>A familiar place to begin your healthcare enquiry.</p>
                <p className='card-info'>At My Family Clinic, we bring dental care, physiotherapy and men's health consultations<br></br>
                    My Family Clinic is a Multi-Speciality Healthcare Centre located in Tagore Nagar-1, Vikhroli East, dedicated to providing accessible and personalised healthcare for individuals and families.</p>
                <p className='card-info'>With Dental Care, Physiotherapy and Wellness Consultations under ONE ROOF, we aim to make quality healthcare convenient, comfortable and approachable.</p>
                <p className='card-info'>We Believe Every Patient DESERVES Time, Attention, Clear Explanations and Compassionate Care.</p>
                <div className="info-cards">
                <div className="info-card">
                    <img className="info-card-icon" src={heartIcon} alt="" />
                    <div className="info-card-content">
                    <h3 className="info-card-title">Multiple Healthcare Services</h3>
                    <p className="info-card-text">Dental, physiotherapy and men's health enquiries.</p>
                    </div>
                </div>

                <div className="info-card">
                    <img className="info-card-icon" src={userIcon} alt="" />
                    <div className="info-card-content">
                    <h3 className="info-card-title">Know Your Practitioner</h3>
                    <p className="info-card-text">Learn about verified professional credentials.</p>
                    </div>
                </div>

                <div className="info-card">
                    <img className="info-card-icon" src={pinIcon} alt="" />
                    <div className="info-card-content">
                    <h3 className="info-card-title">Convenient Local Location</h3>
                    <p className="info-card-text">Tagore Nagar, Vikhroli East.</p>
                    </div>
                </div>

                <div className="info-card">
                    <img className="info-card-icon" src={phoneIcon} alt="" />
                    <div className="info-card-content">
                    <h3 className="info-card-title">Easy to Get in Touch</h3>
                    <p className="info-card-text">Phone, WhatsApp or appointment enquiry.</p>
                    </div>
                </div>
                </div>

                <div className='knowus-buttons'>
                    <button type="submit" className="book-button">
                    <span>Book an Appointment</span>
                </button>
                <div className="call-our-clinic-div">
                    <p>Call Our Clinic  ➜</p>
                </div>
                </div>
                <p className='disc'>
                    Home visits may be available for selected services on request. 
                </p>

            </div>
        </div>
        </>
    );
}
export default KnowUs;