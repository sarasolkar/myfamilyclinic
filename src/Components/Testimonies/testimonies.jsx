import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './testimonies.css';
import quot from "../../assets/testimonies/quot.svg";
import t1 from "../../assets/testimonies/t1.png";
import t3 from "../../assets/testimonies/t2.png";
import t2 from "../../assets/testimonies/t3.png";
import { PiStarFill, PiArrowUpRightBold } from "react-icons/pi";

const reviews = [
    { img: t1, link: "https://www.google.com/maps" },
    { img: t2, link: "https://www.google.com/maps" },
    { img: t3, link: "https://www.google.com/maps" }
];

function Testimonies(){
    return(
        <>
        <div className="testimonies">
            <p className="t-header">Hear From People Who Have <br></br>Visited Our Clinic</p>
            <p className="t-subtitle">Real experiences can help you make a more informed choice.</p>
            <div className="testimonies-cards">
                {reviews.map((r, i) => (
                    <div className="testimonies-card" key={i}>
                        <img src={r.img} alt="Patient review"></img>
                        <a
                            className="review-link"
                            href={r.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View review"
                        >
                            <PiArrowUpRightBold />
                        </a>
                    </div>
                ))}
            </div>
        </div>
        </>
    );
}

export default Testimonies;