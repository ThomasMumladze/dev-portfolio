import { createBrowserRouter } from "react-router";

import { lazy } from "react";

const Home = lazy(() => import("./feature/home/Home"));
const Project = lazy(() => import("./page/Project"));
const About = lazy(() => import("./page/About"));
const Contact = lazy(() => import("./feature/contact/Contact"));
const PageNotFound = lazy(() => import("./page/PageNotFound"));

import Header from "./layout/Header";
import Footer from "./layout/Footer";
import App from "./App";

const route = createBrowserRouter([
    {
        path: "/",
        element: (
            <>
                <Header />
                <App />
                <Footer />
            </>
        ),
        children: [
            { index: true, Component: Home },
            { path: "/contact", Component: Contact },
            { path: "/project", Component: Project },
            { path: "/about-me", Component: About },
        ],
    },
    {
        path: "/*",
        Component: PageNotFound,
    },
]);

export default route;
