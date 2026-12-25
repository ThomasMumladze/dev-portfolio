import "./App.scss";
import "./components/style/index.scss";

// ========== React Hook ========== //
import { useEffect } from "react";

// ========== react-router ========== //
import { Outlet, useLocation } from "react-router";

// ========== component ========== //
// import ContextMenu from "./components/ContextMenu";

function App() {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <>
            {/* <ContextMenu /> */}
            <main>
                <Outlet />
            </main>
        </>
    );
}

export default App;
