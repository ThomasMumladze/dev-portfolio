import { LuCodeXml, LuClock } from "react-icons/lu";
import { FiUser } from "react-icons/fi";
import profile_pic from "../../../assets/profile_picture.jpg";

const HeroCard = () => {
    const profilePicture = profile_pic || "";

    return (
        <div className="hero-visual">
            {/* Experience */}
            <div className="hero-visual__info-card hero-visual__info-card--top">
                <div className="icon">
                    <LuClock size={22} />
                </div>

                <div className="card-content">
                    <div className="card-label">Experience</div>
                    <div className="card-value">3 Years</div>
                </div>
            </div>

            {/* Portrait */}
            <div className="hero-visual__portrait">
                <div className="portrait-inner">
                    <div className="portrait-icon">
                        {profilePicture ? (
                            <img src={profilePicture} alt="..." />
                        ) : (
                            <>
                                <FiUser size={56} />
                                <p className="portrait-description">Add your profile photo</p>
                            </>
                        )}
                    </div>

                    <p className="portrait-name">Thomas Mumladze</p>
                </div>
            </div>

            {/* Focus */}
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
