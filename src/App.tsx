import { useEffect } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import "./App.css";

export const App = () => {
  const { pathname } = useLocation();

  const isOnUser = pathname.startsWith("/user");
  const isOnRepo = pathname.startsWith("/repo");

  useEffect(() => {
    if (isOnUser) {
      const login = pathname.split("/")[2];
      if (login) localStorage.setItem("github-explorer:selected-user", login);
    }
  }, [pathname]);

  useEffect(() => {
    if (isOnRepo) {
      localStorage.setItem("github-explorer:selected-repo", pathname);
    }
  }, [pathname]);

  const savedUser = localStorage.getItem("github-explorer:selected-user");
  const savedRepo = localStorage.getItem("github-explorer:selected-repo");

  const showUser = isOnUser || !!savedUser;
  const userPath = isOnUser ? pathname : `/user/${savedUser}`;

  const showRepo = isOnRepo || !!savedRepo;
  const repoPath = isOnRepo ? pathname : savedRepo!;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-badge" aria-hidden>GH</div>
            <div>
              <div className="brand-title">GitHub Explorer</div>
              <div className="brand-subtitle">
                {pathname === "/" ? "Search users" : "Explore GitHub data"}
              </div>
            </div>
          </div>

          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Search
            </NavLink>

            {showUser && (
              <NavLink to={userPath} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                User
              </NavLink>
            )}

            {showRepo && (
              <NavLink to={repoPath} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                Repo
              </NavLink>
            )}

            <NavLink to="/favorites" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Favorites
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