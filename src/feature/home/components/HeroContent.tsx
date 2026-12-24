const HeroContent = () => {
    return (
        <div className="hero-content reveal visible">
            <div className="hero-badge">
                <span className="status-dot" aria-hidden="true"></span>
                <span>Senior Product Designer &amp; Front-End Developer</span>
            </div>

            <h1 className="hero-title">
                Designing <span className="gradient-text">calm, refined</span> digital products that feel effortless.
            </h1>

            <p className="hero-subtitle">
                I’m Alex Mercer—combining thoughtful product design with clean, accessible front-end engineering to turn
                complex ideas into clear, durable web experiences.
            </p>

            <div className="hero-cta">
                <a href="#work" className="btn btn-primary">
                    <span>View Selected Work</span>
                </a>
                <a href="#contact" className="btn btn-secondary">
                    Get in Touch
                </a>
            </div>
        </div>
    );
};

export default HeroContent;
