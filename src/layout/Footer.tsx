import "./_footer.scss";

import { useEffect, useState } from "react";

import { CHANGELOG } from "../config/changelog";

const Footer = () => {
    console.log(CHANGELOG);
    const formatTime = () => {
        const now = new Date();

        const year = now.getFullYear();
        const hours = String(now.getHours());
        const minutes = String(now.getMinutes());
        const second = String(now.getSeconds());

        return `${year} / ${hours}:${minutes}:${second}`;
    };

    const [time, setTime] = useState(formatTime());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(formatTime());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <footer>
            <div className="footer-container">
                <p>© 2026 / 25 / dec Created By Thomas Mumladze.</p>
                <p>Tbilisi: {time}</p>
                <p>appV: {CHANGELOG && CHANGELOG.map((item, index: number) => <span key={index}>{item.version}</span>)}</p>
            </div>
        </footer>
    );
};

export default Footer;
