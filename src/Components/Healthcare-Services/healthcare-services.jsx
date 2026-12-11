import s1 from '../../assets/Healthcare/s1.png'
import s2 from '../../assets/Healthcare/s2.png'
import s3 from '../../assets/Healthcare/s3.png'
import s4 from '../../assets/Healthcare/s4.png'
import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './healthcare-services.css';
function Healthcare(){
    return(
        <>
        <div className="healthcareservices">
            <p className="miniheader">
                OUR HEALTHCARE SERVICES
            </p>
            <p className="mainheader">
                Find the Care You're Looking For
            </p>
            <div className="our-services">
                <div className="service-cards">
                    <img src={s1} alt="Image of service"></img>
                    <p className="card-header">
                        Dental Care
                    </p>
                    <p className="card-info">
                       Check-ups, cleaning, fillings, root canal treatment, crowns and preventive dentistry.
                    </p>
                    <div>
                        <button className='buttons-hs'>Book Dental Appointment  ➜</button>
                    </div>
                </div>
                 <div className="service-cards">
                    <img src={s2} alt="Image of service"></img>
                    <p className="card-header">
                        Physiotherapy
                    </p>
                    <p className="card-info">
                       Back pain, knee pain, neck pain, joint stiffness, rehabilitation and mobility care.
                    </p>
                    <div>
                        <button className='buttons-hs'>Book Physiotherapy Appointment  ➜</button>
                    </div>
                </div>
                 <div className="service-cards">
                    <img src={s3} alt="Image of service"></img>
                    <p className="card-header">
                        Men’s Health
                    </p>
                    <p className="card-info">
                       Confidential consultations for sexual health, general health and wellness concerns.
                    </p>
                    <div>
                        <button className='buttons-hs'>Book Men's Health Consultation  ➜</button>
                    </div>
                </div>
                 <div className="service-cards">
                    <img src={s4} alt="Image of service"></img>
                    <p className="card-header">
                        Family Healthcare
                    </p>
                    <p className="card-info">
                       Accessible physician consultations and healthcare guidance for families.
                    </p>
                    <div>
                        <button className='buttons-hs'>Book Doctor Consultation  ➜</button>
                    </div>
                </div>

            </div>

        </div>
        </>
    );
}

export default Healthcare;