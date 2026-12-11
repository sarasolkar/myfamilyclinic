import Header from "./Components/Header/Header.jsx";
import Hero from "./Components/Hero/Hero.jsx";
import KnowUs from "./Components/KnowUs/knowus.jsx";
import Glance from "./Components/Glance/glance.jsx";
import StickyButton from "./Components/stickybutton/sticky.jsx";
import Doctor from "./Components/DoctorInfo/DoctorInfo.jsx";
import Faq from "./Components/FAQ/faq.jsx";
import Footer from "./Components/Footer/footer.jsx";
import Testimonies from "./Components/Testimonies/testimonies.jsx";
import Healthcare from "./Components/Healthcare-Services/healthcare-services.jsx";
import "./styles/variables.css";
import "./styles/typography.css";
import "./styles/responsive.css";

function App() {
    return (
        <>
            <Header />
            <Hero/>
            <Healthcare/>
            <KnowUs/>
            <Glance/>
            <Testimonies/>
            <Doctor></Doctor>
            <Faq></Faq>
            <Footer></Footer>
            <StickyButton></StickyButton>
        </>
    );
}

export default App;