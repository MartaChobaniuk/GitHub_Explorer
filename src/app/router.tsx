import { createBrowserRouter } from "react-router-dom";
import { App } from "../App";
import { NotFoundPage } from "../pages/NotFoundPage/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        lazy: () =>
          import("../pages/SearchPage/SearchPage").then((m) => ({
            Component: m.SearchPage,
          })),
      },
      {
        path: "user/:login",
        lazy: () =>
          import("../pages/UserPage/UserPage").then((m) => ({
            Component: m.UserPage,
          })),
      },
      {
        path: "repo/:owner/:repo",
        lazy: () =>
          import("../pages/RepoPage/RepoPage").then((m) => ({
            Component: m.RepoPage,
          })),
      },
      {
        path: "favorites",
        lazy: () =>
          import("../pages/FavoritesPage/FavoritesPage").then((m) => ({
            Component: m.FavoritesPage,
          })),
      },
      {
        path: "*",
        lazy: () =>
          import("../pages/NotFoundPage/NotFoundPage").then((m) => ({
            Component: m.NotFoundPage,
          }))
      },
    ],
  },
]);
