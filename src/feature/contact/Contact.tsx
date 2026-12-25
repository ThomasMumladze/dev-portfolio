import "./styles/_contact.scss";

import { GoMail } from "react-icons/go";

import { FiGithub, FiLinkedin, FiDribbble } from "react-icons/fi";

import Form from "./components/Form";

import { social_data } from "./config/socialMedia";

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="glow-3"></div>
            <div className="contact--container">
                <div className="contact-shell">
                    <div>
                        <span className="eyebrow">Contact</span>
                        <h2 className="section-title">Let’s build something thoughtful together.</h2>
                        <p className="section-desc">
                            Have a project in mind or just want to say hello? Send a note through the form or reach out
                            directly by email.
                        </p>

                        <a
                            href="mailto:hello@alexmercer.design"
                            className="contact-email"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <GoMail />
                            <span>mumladzea4@gmail.com</span>
                        </a>

                        <div className="social-row" aria-label="Social Links">
                            {social_data.map((social) => (
                                <a
                                    key={social.id}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-btn"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>
                    <Form />
                </div>
            </div>
        </div>
    );
};

export default Contact;
