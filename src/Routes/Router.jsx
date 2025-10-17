import { createBrowserRouter } from "react-router";
import Header from "../components/Header";
import MainLayout from "../layouts/MainLayout";
import CategoryNews from "../pages/CategoryNews";
import Home from "../pages/Home";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                // index: true,
                path: "",
                element: <Home />
            },
            {
                path: "/category/:id",
                element: <CategoryNews />,
                loader: () => fetch("/news.json")
            }
        ]
    },
    {
        path: "/auth",
        element: <h2>Authentication Layout</h2>
    },
    {
        path: "/news",
        element: <h2>News Layout</h2>
    },
    {
        path: "/*",
        element: <h2>Error 404</h2>
    },
])

export default router;