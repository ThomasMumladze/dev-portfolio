import "./styles/_contact.scss";

import { GoMail } from "react-icons/go";

import { FiGithub, FiLinkedin, FiDribbble } from "react-icons/fi";
import Form from "./components/Form";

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
                            <span>hello@alexmercer.design</span>
                        </a>

                        <div className="social-row" aria-label="Social Links">
                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-btn">
                                <FiGithub />
                                GitHub
                            </a>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn">
                                <FiLinkedin />
                                LinkedIn
                            </a>
                            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="social-btn">
                                <FiDribbble />
                                Dribbble
                            </a>
                        </div>
                    </div>
                    <Form />
                </div>
            </div>
        </div>
    );
};

export default Contact;
