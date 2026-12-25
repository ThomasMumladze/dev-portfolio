import "./_footer.scss";

import { useEffect, useState } from "react";

import { CHANGELOG } from "../../config/changelog";
import { formatTime } from "../../helper/formatTime";

const Clock = () => {
    const [time, setTime] = useState(() => formatTime());

    useEffect(() => {
        const interval = setInterval(() => setTime(formatTime()), 1000);

        return () => clearInterval(interval);
    }, []);

    return <p>Tbilisi: {time}</p>;
};

const Footer = () => {
    return (
        <footer>
            <div className="footer-container">
                <p>© 2026 / 25 / dec Created By Thomas Mumladze.</p>
                <Clock />
                <p>
                    appV: <span>{CHANGELOG[CHANGELOG.length - 1]?.version}</span>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
