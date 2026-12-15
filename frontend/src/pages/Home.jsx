import Header from "../components/Header";
import HeroSection from "../components/home/HeroSection";
import FoundItemsCards from "../components/home/FoundItemsCards";
import HowItWorks from "../components/home/HowItWorks";
import CampusAtAGlance from "../components/home/CampusAtAGlance";
import Footer from "../components/Footer";

const Home = () => {
    return (
        <>
            <Header />
            <HeroSection />
            <FoundItemsCards />
            <HowItWorks />
            <CampusAtAGlance />
            <Footer />
        </>
        
            
        
    )
}

export default Home