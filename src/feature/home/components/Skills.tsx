import { skill_data } from "../data/skillData";

const Skills = () => {
    return (
        <div className="skills">
            <p className="skills-label">Core Skills &amp; Everyday Tools</p>
            <div className="skills-grid">
                {skill_data &&
                    skill_data.map((item) => (
                        <span className="skill-pill" key={item.id}>
                            <span className="icon" style={{ color: item.color }}>
                                {item.svg}
                            </span>
                            {item.skillName}
                        </span>
                    ))}
            </div>
        </div>
    );
};

export default Skills;
