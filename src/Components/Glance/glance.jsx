import "../../styles/variables.css";
import '../../styles/responsive.css';
import '../../styles/typography.css';
import './glance.css';
import docvist from '../../assets/Glance/docvist.mov'
import vid from '../../assets/Glance/vid.png'
function Glance(){
    return(
        <>
        <div className="myfamilyataglance ">
            <div className="glance-info">
                <p className="miniheader">MY FAMILY CLINIC AT A GLANCE</p>
                <p className="mainheader">Get to Know Our Clinic</p>
                <p className="subtitle">A few facts about the care and people behind My Family Clinic.</p>

                <div className="stats">
                    <div className="stat-info">
                        <p className="num">15+</p>
                        <p className="desc">Years of Clinical Experience</p>
                    </div>
                    <div className="stat-info">
                        <p className="num">50000+</p>
                        <p className="desc">Patients Consulted</p>
                    </div>
                    <div className="stat-info">
                        <p className="num">20000+</p>
                        <p className="desc">Home Visits</p>
                    </div>
                </div>
            </div>
            <div className="imgholder">
                <img src={vid}></img>
            </div>
        </div>
        </>
    );
}
export default Glance;