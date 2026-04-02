import { Link } from "react-router-dom";
import "./NotFoundPage.css";

export const NotFoundPage = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Page not found</p>

      <Link to="/" className="nav-link">
        ← Back to search
      </Link>
    </div>
  );
};
