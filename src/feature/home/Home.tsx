import "./style/_home.scss";

import HeroCard from "./components/HeroCard";
import HeroContent from "./components/HeroContent";
import Skills from "./components/Skills";
import AboutMe from "./components/AboutMe";
import Services from "./components/Services";

const Home = () => {
    return (
        <div className="home-page">
            <section className="hero">
                <div className="glow-1 ambient-glow"></div>
                <div className="glow-2 ambient-glow"></div>
                <div className="hero--grid-container">
                    <HeroContent />
                    <HeroCard />
                </div>
            </section>

            <section className="skills-strip">
                <Skills />
            </section>

            <section className="about-me">
                <AboutMe />
            </section>

            <section className="services">
                <Services />
            </section>
        </div>
    );
};

export default Home;
