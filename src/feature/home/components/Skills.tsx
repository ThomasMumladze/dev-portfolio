import { FaFigma, FaHtml5, FaCss3, FaSass, FaBootstrap, FaNodeJs, FaGitAlt, FaGithub, FaNpm, FaCode } from "react-icons/fa6";
import { TbBrandCSharp, TbApi, TbSql } from "react-icons/tb";
import { IoLogoJavascript } from "react-icons/io";
import { SiTypescript, SiReactrouter, SiPostman, SiDotnet, SiReact, SiTailwindcss, SiVite } from "react-icons/si";
import { BsFiletypeScss } from "react-icons/bs";
import { VscVscodeInsiders } from "react-icons/vsc";
import { BiLogoVisualStudio } from "react-icons/bi";

const skill_data = [
    { id: 1, skillName: "React", svg: <SiReact />, color: "#61DAFB" },
    { id: 2, skillName: ".NET Core", svg: <SiDotnet />, color: "#512BD4" },
    { id: 3, skillName: "C#", svg: <TbBrandCSharp />, color: "#9B4F96" },
    { id: 4, skillName: "JavaScript", svg: <IoLogoJavascript />, color: "#F7DF1E" },
    { id: 5, skillName: "TypeScript", svg: <SiTypescript />, color: "#3178C6" },
    { id: 6, skillName: "HTML5", svg: <FaHtml5 />, color: "#E34F26" },
    { id: 7, skillName: "CSS3", svg: <FaCss3 />, color: "#1572B6" },
    { id: 8, skillName: "SCSS", svg: <BsFiletypeScss />, color: "#CC6699" },
    { id: 9, skillName: "Sass", svg: <FaSass />, color: "#CC6699" },
    { id: 10, skillName: "Tailwind CSS", svg: <SiTailwindcss />, color: "#06B6D4" },
    { id: 11, skillName: "Bootstrap", svg: <FaBootstrap />, color: "#7952B3" },
    { id: 14, skillName: "React Router", svg: <SiReactrouter />, color: "#F44250" },
    { id: 15, skillName: "Vite", svg: <SiVite />, color: "#646CFF" },
    { id: 16, skillName: "Node.js", svg: <FaNodeJs />, color: "#5FA04E" },
    { id: 17, skillName: "REST API", svg: <TbApi />, color: "#00A98F" },
    { id: 18, skillName: "Entity Framework Core", svg: <TbBrandCSharp />, color: "#68217A" },
    { id: 19, skillName: "Microsoft SQL Server", svg: <TbSql />, color: "#CC2927" },
    { id: 22, skillName: "Git", svg: <FaGitAlt />, color: "#F05032" },
    { id: 23, skillName: "GitHub", svg: <FaGithub />, color: "#FFFFFF" },
    { id: 25, skillName: "Figma", svg: <FaFigma />, color: "#F24E1E" },
    { id: 26, skillName: "VS Code", svg: <VscVscodeInsiders />, color: "#007ACC" },
    { id: 27, skillName: "Visual Studio", svg: <BiLogoVisualStudio />, color: "#854CC7" },
    { id: 28, skillName: "Postman", svg: <SiPostman />, color: "#FF6C37" },
    { id: 29, skillName: "npm", svg: <FaNpm />, color: "#CB3837" },
    { id: 32, skillName: "Clean Code", svg: <FaCode />, color: "#A1A1AA" },
];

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
