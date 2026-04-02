import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useFavorites } from "../../hooks/useFavorites";
import "./FavoritesPage.css";
import { useMemo } from "react";
import { Pagination } from "../../components/Pagination/Pagination";

export const FavoritesPage = () => {
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const { favorites, remove, clear } = useFavorites();

  const PER_PAGE = 10;

  const pageParam = Number(params.get("page") ?? "1");
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  const totalPages = Math.max(1, Math.ceil(favorites.length / PER_PAGE));

  const paginatedFavorites = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    const end = start + PER_PAGE;
    return favorites.slice(start, end);
  }, [favorites, page]);

  const goPrev = () =>
    setParams({ page: String(Math.max(1, page - 1)) });

  const goNext = () =>
    setParams({ page: String(Math.min(totalPages, page + 1)) });

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <h1>Favorites</h1>
        <button onClick={clear} disabled={!favorites.length}>
          Clear
        </button>
      </div>

      {!favorites.length && <div className="muted">No favorites yet.</div>}

      <div className="favorites-list">
        {paginatedFavorites.map((u) => (
          <div key={u.id} className="fav-row">
            <Link
              className="fav-link"
              to={`/user/${u.login}`}
              state={{ from: location.pathname + location.search }}
            >
              {u.login}
            </Link>
            <button onClick={() => remove(u.id)}>Remove</button>
          </div>
        ))}
      </div>

      {favorites.length > PER_PAGE && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </div>
  );
};
