import { createBrowserRouter } from "react-router-dom";
import { App } from "../App";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        lazy: () =>
          import("../pages/SearchPage").then((m) => ({
            Component: m.SearchPage,
          })),
      },
      {
        path: "user",
        lazy: () =>
          import("../pages/UserPage").then((m) => ({
            Component: m.UserPage,
          })),
      },
      {
        path: "repo",
        lazy: () =>
          import("../pages/RepoPage").then((m) => ({
            Component: m.RepoPage,
          })),
      },
    ],
  },
]);
