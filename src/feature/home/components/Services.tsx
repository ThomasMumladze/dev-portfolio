import { LuCheck } from "react-icons/lu";

import H2 from "../../../components/ui/H2";
import P from "../../../components/ui/P";
import H3 from "../../../components/ui/H3";

import { services_data } from "../data/serviceData";

const Services = () => {
    return (
        <div className="services-wrapper">
            <div className="section--header">
                <span className="section--header-eyebrow">Services</span>

                <H2
                    className="section--header-title"
                    children={<>Building modern web applications with clean code and thoughtful engineering.</>}
                />

                <P
                    className="section--header-desc"
                    title="Clear, focused capabilities designed for teams and founders who value thoughtful execution."
                />
            </div>

            <div className="service-grid">
                {services_data.map((service) => (
                    <article className="service-card" key={service.id}>
                        <div className="service-icon">{service.icon}</div>

                        <H3 title={service.title} className="service-title" />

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
