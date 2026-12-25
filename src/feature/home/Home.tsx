import "./style/_home.scss";

import HeroCard from "./components/HeroCard";
import HeroContent from "./components/HeroContent";
import Skills from "./components/Skills";
import AboutMe from "./components/AboutMe";
import Services from "./components/Services";
import GitHubRepo from "./components/GitHubRepo";
import MyWork from "./components/MyWork";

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

            <section className="git-hub-repository">
                <GitHubRepo loadingStart={1} />{" "}
            </section>

            <section className="how-i-work-section">
                <MyWork />
            </section>
        </div>
    );
};

export default Home;
