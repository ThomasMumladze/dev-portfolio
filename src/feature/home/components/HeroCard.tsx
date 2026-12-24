import { GiAlarmClock } from "react-icons/gi";

const HeroCard = () => {
    return (
        <div className="hero-visual">
            <div className="hero-visual__info-card hero-visual__info-card--top">
                <div className="icon">
                    <GiAlarmClock />
                </div>

                <div className="card-content">
                    <div className="hero-visual__card-label">Experience</div>
                    <div className="hero-visual__card-value">7+ Years</div>
                </div>
            </div>

            <div className="hero-visual__portrait">
                <div className="portrait-inner">
                    <div className="portrait-icon">{/* Portrait icon */}</div>

                    <p className="portrait-name">Alex Mercer</p>
                    <p className="portrait-description">Replace with your portrait photo</p>
                </div>
            </div>

            <div className="hero-visual__info-card hero-visual__info-card--bottom">
                <div className="hero-visual__icon">{/* Code icon */}</div>

                <div className="hero-visual__card-content">
                    <div className="hero-visual__card-label">Focus</div>
                    <div className="hero-visual__card-value">Design Systems &amp; UI</div>
                </div>
            </div>
        </div>
    );
};

export default HeroCard;
