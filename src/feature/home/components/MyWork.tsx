export const work_process_data = [
    {
        id: 1,
        number: "01",
        title: "Requirements & Planning",
        description:
            "Understanding project goals, defining requirements, identifying technical needs, and planning the application structure.",
    },
    {
        id: 2,
        number: "02",
        title: "Architecture & Development",
        description:
            "Planning application architecture, building reusable React components, and developing reliable back-end solutions with .NET Core.",
    },
    {
        id: 3,
        number: "03",
        title: "Integration & Testing",
        description:
            "Connecting front-end and back-end through REST APIs, integrating databases, testing functionality, and fixing issues.",
    },
    {
        id: 4,
        number: "04",
        title: "Optimization & Deployment",
        description:
            "Improving performance, refining user experience, ensuring code quality, and preparing the application for deployment.",
    },
];

const MyWork = () => {
    return (
        <div className="work--container">
            <div className="section--header">
                <span className="section--header-eyebrow">How I Work</span>
                <h2 className="section--header-title">From initial concept to a reliable, production-ready application.</h2>
            </div>
            <div className="timeline">
                {work_process_data.map((item) => (
                    <article className="step-card" key={item.id}>
                        <div className="step-num">{item.number}</div>

                        <h3 className="step-title">{item.title}</h3>

                        <p className="step-desc">{item.description}</p>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default MyWork;
