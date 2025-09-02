import HomePage from "./pages/HomePage"
import AllGamesPage from "./pages/AllGamesPage"
import Layout from "./components/Layout"
import FavoritesPage from "./pages/FavoritesPage"
import ContactPage from "./pages/ContactPage"
import { createBrowserRouter } from "react-router-dom"
import SingleGamePage from "./pages/SingleGamePage"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
            index: true,
            element: <HomePage />
            },
            {
            path: "games",
            element: <AllGamesPage />
            },
            {
            path: "games/:id", // dynamic route for a single game
            element: <SingleGamePage />,
            },
            {
            path: "favorites",
            element: <FavoritesPage />
            },
            {
            path: "contact",
            element: <ContactPage />
            },
        ]
    }
])
