import "./_header.scss";
// ========== component ========== //
import { Link } from "react-router";

import Navigation from "../components/Navigation";

const Header = () => {
    return (
        <header className="main-header">
            <div className="main-header--inner">
                <Link to={"/"} className="brand" aria-label="Alex Mercer Home">
                    <span className="brand-mark">TM</span>
                    <span>Thomas mumladze</span>
                </Link>

                <Navigation />

                <div className="nav-actions">
                    <Link to={"/Contact"} className="btn-sm">
                        Contact
                    </Link>

                    {false ? (
                        <Link className="btn-sm" to="/admin-dashboard">
                            admin
                        </Link>
                    ) : (
                        <Link className="btn-sm" to={"/log-in"}>
                            login
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
