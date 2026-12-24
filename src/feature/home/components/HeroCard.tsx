import { LuCodeXml, LuClock } from "react-icons/lu";
import { FiUser } from "react-icons/fi";

const HeroCard = () => {
    return (
        <div className="hero-visual">
            <div className="hero-visual__info-card hero-visual__info-card--top">
                <div className="icon">
                    <LuClock size={22} />
                </div>

                <div className="card-content">
                    <div className="card-label">Experience</div>
                    <div className="card-value">3 Years</div>
                </div>
            </div>

            <div className="hero-visual__portrait">
                <div className="portrait-inner">
                    <div className="portrait-icon">
                        <FiUser size={56} />
                    </div>

                    <p className="portrait-name">Thomas Mumladze</p>
                    <p className="portrait-description">Replace with your portrait photo</p>
                </div>
            </div>

            <div className="hero-visual__info-card hero-visual__info-card--bottom">
                <div className="icon">
                    <LuCodeXml size={22} />
                </div>

                <div className="card-content">
                    <div className="card-label">Focus</div>
                    <div className="card-value">.NET Core & React Development</div>
                </div>
            </div>
        </div>
    );
};

export default HeroCard;
