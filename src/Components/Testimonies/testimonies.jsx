import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './testimonies.css';
import quot from '../../assets/testimonies/quot.svg'
import { PiStarFill } from "react-icons/pi";


function Testimonies(){
    return(
        <>
        <div className="testimonies">
            <p className="t-header">Hear From People Who Have <br></br>Visited Our Clinic</p>
            <p className="t-subtitle">Real experiences can help you make a more informed choice.</p>
            <div className="testimonies-cards">
            <div className="testimonies-card">
                <div className="card-quotation">
                <img src={quot}></img>
            </div>
            <p className="card-text">
                Dr Vikita is extremely genuine. Her diagnosis is perfect. She is extremely soft spoken and gentle while treating. Especially she is good with children. I highly recommend Dr Vikita Dhaliwal and my family clinic for dental issues.
            </p>
            <hr ></hr>
            <div className="stars">
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
            </div>
            <p className="reviewer">vaishali janawade-kanthi</p>
            </div>

            <div className="testimonies-card">
                <div className="card-quotation">
                <img src={quot}></img>
            </div>
            <p className="card-text">
                I had a wonderful first experience at this dental clinic. The doctor was very sweet, kind, friendly and welcoming. I felt comfortable and impressed from the very first meeting. Truly a lovely experience. Highly recommended!
            </p>
            <hr ></hr>
            <div className="stars">
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
            </div>
            <p className="reviewer">Nishant Jadhav</p>
            </div>

            <div className="testimonies-card">
                <div className="card-quotation">
                <img src={quot}></img>
            </div>
            <p className="card-text">
                One of the best dentist i have seen, she knows her job very well She listen to the patient very patiently and she do the treatment from the rout cause Very Satisfied With the Treatment from Dr. Vikita.
            </p>
            <hr ></hr>
            <div className="stars">
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
                <PiStarFill size={32} color="#FFC800" />
            </div>
            <p className="reviewer">Abhishek Chauhan</p>
            </div>
            
            </div>
        </div>
        
        </>
    );
}

export default Testimonies;