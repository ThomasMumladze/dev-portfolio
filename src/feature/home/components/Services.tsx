import { LuCode, LuDatabase, LuLayers3, LuCheck } from "react-icons/lu";
const services_data = [
    {
        id: 1,
        title: "Front-End Development",
        icon: <LuCode size={20} />,
        list: [
            "React & TypeScript development",
            "Responsive UI implementation",
            "Reusable components & architecture",
            "SCSS / Sass & Tailwind CSS",
            "Performance optimization",
        ],
    },
    {
        id: 2,
        title: "Back-End Development",
        icon: <LuDatabase size={20} />,
        list: [
            ".NET Core & C# development",
            "RESTful API development",
            "Microsoft SQL Server",
            "Entity Framework Core",
            "Database design & integration",
        ],
    },
    {
        id: 3,
        title: "Full-Stack Development",
        icon: <LuLayers3 size={20} />,
        list: [
            "End-to-end web application development",
            "Front-End & Back-End integration",
            "API integration",
            "Authentication & authorization",
            "Clean code & maintainable architecture",
        ],
    },
];

const Services = () => {
    return (
        <div className="services-wrapper">
            <div className="section--header">
                <span className="section--header-eyebrow">Services</span>

                <h2 className="section--header-title">
                    Building modern web applications with clean code and thoughtful engineering.
                </h2>

                <p className="section--header-desc">
                    Clear, focused capabilities designed for teams and founders who value thoughtful execution.
                </p>
            </div>

            <div className="service-grid">
                {services_data.map((service) => (
                    <article className="service-card" key={service.id}>
                        <div className="service-icon">{service.icon}</div>

                        <h3 className="service-title">{service.title}</h3>

                        <ul className="service-list">
                            {service.list.map((item, index) => (
                                <li key={index}>
                                    <LuCheck />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default Services;
