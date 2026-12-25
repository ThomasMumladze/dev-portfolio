import { createBrowserRouter } from "react-router";

import { lazy } from "react";

const Home = lazy(() => import("./feature/home/Home"));
const Contact = lazy(() => import("./feature/contact/Contact"));
const PageNotFound = lazy(() => import("./page/PageNotFound"));

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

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
        ],
    },
    {
        path: "/*",
        Component: PageNotFound,
    },
]);

export default route;
