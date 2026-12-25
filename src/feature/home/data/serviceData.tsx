import { LuCode, LuDatabase, LuLayers3, LuCheck } from "react-icons/lu";
export const services_data = [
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
