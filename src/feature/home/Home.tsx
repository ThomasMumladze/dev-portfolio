import "./style/_hero.scss";

import HeroCard from "./components/HeroCard";
import HeroContent from "./components/HeroContent";

const Home = () => {
    return (
        <section className="hero">
            <div className="glow-1 ambient-glow"></div>
            <div className="glow-2 ambient-glow"></div>
            <div className="hero--grid-container">
                <HeroContent />
                <HeroCard />
            </div>
        </section>
    );
};

export default Home;
