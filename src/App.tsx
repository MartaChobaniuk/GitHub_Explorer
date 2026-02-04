import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./App.css";

export const App = () => {
  const { pathname } = useLocation();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-badge" aria-hidden>
              GH
            </div>

            <div>
              <div className="brand-title">GitHub Explorer</div>
              <div className="brand-subtitle">
                {pathname === "/" ? "Search users" : "Explore GitHub data"}
              </div>
            </div>
          </div>

          <nav className="nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Search
            </NavLink>

            <NavLink
              to="/user"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              User
            </NavLink>

            <NavLink
              to="/repo"
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Repo
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
};

