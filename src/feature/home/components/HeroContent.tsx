import H1 from "../../../components/ui/H1";

const HeroContent = () => {
    return (
        <div className="hero-content reveal visible">
            <div className="hero-badge">
                <span className="status-dot" aria-hidden="true"></span>
                <span>.NET Developer &amp; Front-End Engineer</span>
            </div>

            <H1
                className="hero-title"
                children={
                    <>
                        Building <span className="gradient-text">modern digital</span> experiences with
                        <span className="gradient-text">.NET &amp; React</span>
                    </>
                }
            />

            <p className="hero-subtitle">
                I’m a developer focused on building clean, responsive, and user-friendly web applications. Combining .NET Core
                backend development with modern React front-end technologies, I turn ideas into functional, scalable, and
                intuitive digital products.
            </p>

            <div className="hero-cta">
                <a href="#work" className="mine-btn btn-primary">
                    <span>View Selected Work</span>
                </a>
                <a href="#contact" className="mine-btn btn-secondary">
                    Get in Touch
                </a>
            </div>
        </div>
    );
};

export default HeroContent;
