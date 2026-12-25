import { FiLayers, FiBriefcase } from "react-icons/fi";
import { MdLanguage } from "react-icons/md";

import H2 from "../../../components/ui/H2";
import P from "../../../components/ui/P";

const AboutMe = () => {
    return (
        <div className="about-me--wrapper">
            <div className="section--header">
                <span className="section--header-eyebrow">about me</span>
                <H2
                    className="section--header-title"
                    children={<>Building modern web applications with clean code and thoughtful engineering.</>}
                />
            </div>

            <div className="about-grid">
                <div className="about-text">
                    <P
                        title="With 3 years of experience in web development, I focus on building responsive, efficient, and
                        user-friendly applications using React and .NET Core. I enjoy turning complex ideas into practical
                        digital solutions with clean architecture and maintainable code."
                    />

                    <P
                        title="My development approach combines modern front-end technologies with reliable back-end solutions. I pay
                        attention to performance, reusable components, responsive layouts, and writing code that remains easy
                        to understand and maintain as projects grow."
                    />

                    <P
                        title="I’m continuously learning, exploring new technologies, and improving my development skills. My goal is
                        to build meaningful applications that solve real problems and deliver a smooth user experience."
                    />
                </div>

                <div className="highlights-stack">
                    <div className="highlight-card">
                        <div className="highlight-icon">
                            <FiBriefcase size={20} />
                        </div>
                        <div>
                            <h3 className="highlight-title">3 Years of Experience</h3>
                            <p className="highlight-desc">
                                Hands-on experience building web applications, responsive interfaces, and reusable components.
                            </p>
                        </div>
                    </div>

                    <div className="highlight-card">
                        <div className="highlight-icon">
                            <FiLayers size={20} />
                        </div>
                        <div>
                            <h3 className="highlight-title">Full-Stack Development</h3>
                            <p className="highlight-desc">
                                Working with React, TypeScript, .NET Core, C#, REST APIs, and Microsoft SQL Server.
                            </p>
                        </div>
                    </div>

                    <div className="highlight-card">
                        <div className="highlight-icon">
                            <MdLanguage size={20} />
                        </div>
                        <div>
                            <h3 className="highlight-title">Open to Opportunities</h3>
                            <p className="highlight-desc">
                                Interested in remote opportunities, collaborative projects, and challenging development
                                experiences.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutMe;
