import Button from "../../../components/ui/button/Button";

const Form = () => {
    return (
        <form className="contact-form">
            <div className="form-row">
                <div className="field">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="Your name" />
                </div>
                <div className="field">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="you@example.com" />
                </div>
            </div>
            <div className="field">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="Project inquiry" />
            </div>
            <div className="field">
                <label htmlFor="message">Message</label>
                <textarea rows={5} id="message" name="message" placeholder="Tell me a bit about your project..."></textarea>
            </div>

            <Button children={"Send Message"} btnClassName="btn-primary" clickFunction={() => {}} />

            <div id="formFeedback" className="form-feedback" role="status" aria-live="polite"></div>
        </form>
    );
};

export default Form;
