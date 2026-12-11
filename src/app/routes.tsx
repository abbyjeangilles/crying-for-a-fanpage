import { createBrowserRouter } from "react-router";
import ArtistPage from "../pages/ArtistPage";
import CollectiblesPage from "../pages/CollectiblesPage";
import FavoritesPage from "../pages/FavoritesPage";
import HomePage from "../pages/HomePage";
import NotFoundPage from "../pages/NotFoundPage";

export const router = createBrowserRouter(
  [
    { path: "/", Component: HomePage },
    { path: "/artist", Component: ArtistPage },
    { path: "/collectibles", Component: CollectiblesPage },
    { path: "/favorites", Component: FavoritesPage },
    { path: "*", Component: NotFoundPage },
  ],
  { basename: import.meta.env.BASE_URL },
);
