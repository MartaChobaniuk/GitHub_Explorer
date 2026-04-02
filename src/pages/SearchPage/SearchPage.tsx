import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { useDebouncedValue } from "../../hooks/useDebouncedValue";
import { githubApi } from "../../api/github";
import { Skeleton } from "../../components/Skeleton/Skeleton";
import { ErrorState } from "../../components/ErrorState/ErrorState";

import "./SearchPage.css";
import { Pagination } from "../../components/Pagination/Pagination";
import { useFavorites } from "../../hooks/useFavorites";

const PER_PAGE = 10;
const SEARCH_KEY = "github-explorer:last-search";

export const SearchPage = () => {
  const [params, setParams] = useSearchParams();

  const q = params.get("q") ?? "";
  const page = Number(params.get("page") ?? "1");

  const [input, setInput] = useState(q);
  const debounced = useDebouncedValue(input, 400);
  const { isFavorite, toggle } = useFavorites();

  useEffect(() => {
    const q = params.get("q");
    if (!q) {
      const saved = localStorage.getItem(SEARCH_KEY);
      if (saved) setParams({ q: saved, page: "1" }, { replace: true });
    }
  }, []);

  useEffect(() => {
    if (q) localStorage.setItem(SEARCH_KEY, q);
  }, [q]);

  useEffect(() => {
    setInput(q);
  }, [q]);

  useEffect(() => {
    setInput(q);
  }, [q]);

  useEffect(() => {
    if (debounced === q) return;

    const nextQ = debounced.trim();
    const next = new URLSearchParams(params);

    if (nextQ) next.set("q", nextQ);
    else next.delete("q");

    next.set("page", "1");
    setParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  const query = useQuery({
    queryKey: ["searchUsers", q, page],
    queryFn: () => githubApi.searchUsers(q, page, PER_PAGE),
    enabled: q.trim().length > 0,
  });

  const totalCount = query.data?.total_count ?? 0;

  const effectiveTotal = Math.min(totalCount, 1000);
  const totalPages = Math.max(1, Math.ceil(effectiveTotal / PER_PAGE));

  const goPrev = () => {
    setParams({ q, page: String(page - 1) }, { replace: false });
  };

  const goNext = () => {
    setParams({ q, page: String(page + 1) }, { replace: false });
  };

  return (
    <div className="search-page">
      <h1 className="search-title">Search users</h1>

      <input
        className="search-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search GitHub users…"
      />

      {query.isLoading && <Skeleton />}
      {query.isError && <ErrorState error={query.error} />}

      <div className="search-results">
        {query.data?.items.map((u) => (
          <div key={u.id} className="user-row">
            <div className="user-info">
              <img
                src={u.avatar_url}
                alt={u.login}
                className="user-avatar"
              />
              <div className="user-login">{u.login}</div>
            </div>

            <div className="user-actions">
              <Link
                to={`/user/${u.login}`}
                state={{ from: location.pathname + location.search }}
                className="nav-link"
              >
                Open
              </Link>


              <button
                className="fav-btn"
                onClick={() =>
                  toggle({
                    id: u.id,
                    login: u.login,
                    avatar_url: u.avatar_url,
                    html_url: u.html_url,
                  })
                }
                aria-label="toggle favorite"
                title={isFavorite(u.id) ? "Remove from favorites" : "Add to favorites"}
              >
                {isFavorite(u.id) ? "★" : "☆"}
              </button>
            </div>
          </div>
        ))}
      </div>


      {q.trim() && !query.isLoading && !query.isError && (
        <Pagination page={page} totalPages={totalPages} onPrev={goPrev} onNext={goNext} />
      )}

    </div>
  );
};