import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './DoctorInfo.css';
import doc1 from '../../assets/DoctorInfo/doc1.png'
import doc2 from '../../assets/DoctorInfo/doc2.png'
function DoctorInfo(){
    return(
        <>
        <div className="doctorinfo">
            <p className="miniheader">
                MEET OUR HEALTHCARE PROFESSIONALS
            </p>
            <p className="mainheader">Get to Know the Professionals<br></br>Behind Your Care</p>
            <p className="subtitle-doctorinfo">Knowing who you'll consult can help you feel more confident about taking the<br></br> first step.</p>
            <p className="subtitle-doctorinfo">Learn about the doctors associated with My Family Clinic and their professional areas of practice.</p>

            <div className="doctors">
                <div className="doctor">
                    <div className="doctor-img">
                        <img src={doc1}></img>
                    </div>
                    <div className="info-doctor-div">
                        <p className="miniheader">DENTAL CARE</p>
                        <p className="doc-header">Dr. Vikita Dhiliwal</p>
                        <p className="doc-title">Medical Director & Chief Dental Surgeon</p>
                        <p className="doc-info">Dr. Vikita Dhiliwal is associated with the dental care services at My Family Clinic.</p>
                        <ul className="doc-ptrs">
                            <li>Dental Check-ups</li>
                            <li>Preventive Dental Care</li>
                            <li>Restorative Treatments</li>
                        </ul>
                        <a href="" className="redirect">Enquire About Dental Care   ➜</a>
                    </div>
                </div>
                <div className="doctor">
                    <div className="doctor-img">
                        <img src={doc2}></img>
                    </div>
                    <div className="info-doctor-div">
                        <p className="miniheader">MEN’S HEALTH & WELLNESS</p>
                        <p className="doc-header">Dr. Sunil Dhiliwal</p>
                        <p className="doc-title">Physician & Sexologist</p>
                        <p className="doc-info">Dr. Sunil Dhiliwal is listed as a physician providing men's health and wellness consultations at My Family Clinic. </p>
                        <ul className="doc-ptrs">
                            <li>General Healthcare</li>
                            <li>Men's Health</li>
                            <li>Sexual Wellness</li>
                        </ul>
                        <a href="" className="redirect">Enquire About a Consultation   ➜</a>
                    </div>
                </div>
            </div>
            <hr className="doctor-hr"></hr>
            <div className="footer-doc">
                <p className="footer-doc-text">Have a question before booking? Contact our team to find out which consultations are available and how to request an appointment.</p>
                <button className="footer-doc-btn">Contact the Clinic</button>
            </div>
        </div>
        </>
    );
}

export default DoctorInfo;