import App from "@/App";
import FavoritesPage from "@/page/FavoritePage";
import Home from "@/page/Home";
import { createBrowserRouter } from "react-router";



 const router =createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                path: "/",
                Component: Home,
            },
            {
                path: "favoritesPage",
                Component: FavoritesPage,
            },
        ]
    }
])


export default router;