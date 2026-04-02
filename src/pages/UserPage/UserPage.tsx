import { useMemo } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import "./UserPage.css";
import { githubApi } from "../../api/github";
import { ErrorState } from "../../components/ErrorState/ErrorState";
import { Skeleton } from "../../components/Skeleton/Skeleton";
import { Pagination } from "../../components/Pagination/Pagination";

const PER_PAGE = 10;

export const UserPage = () => {
  const { login = "" } = useParams();
  const [params, setParams] = useSearchParams();

  const pageParam = Number(params.get("page") ?? "1");
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";

  const userQuery = useQuery({
    queryKey: ["user", login],
    queryFn: () => githubApi.getUser(login),
    enabled: !!login,
  });

  const reposQuery = useQuery({
    queryKey: ["userRepos", login, page, PER_PAGE],
    queryFn: () => githubApi.getUserRepos(login, page, PER_PAGE),
    enabled: !!login,
  });

  const totalRepos = userQuery.data?.public_repos ?? 0;
  const totalPages = Math.max(1, Math.ceil(Math.min(totalRepos, 1000) / PER_PAGE));

  const goPrev = () => setParams({ page: String(page - 1) });
  const goNext = () => setParams({ page: String(page + 1) });

  const subtitle = useMemo(() => {
    if (userQuery.isLoading) return "Loading profile…";
    if (userQuery.data)
      return `${userQuery.data.followers} followers · ${userQuery.data.following} following · ${userQuery.data.public_repos} repos`;
    return "";
  }, [userQuery.isLoading, userQuery.data]);

  const repos = Array.isArray(reposQuery.data) ? reposQuery.data : [];

  if (!login) return <div className="user-page">No user selected.</div>;

  return (
    <div className="user-page">
      <div className="user-top">
        <Link to={from} className="back-link">← Back to search</Link>

        <h1 className="user-title">@{login}</h1>
        <div className="user-subtitle">{subtitle}</div>
      </div>

      {userQuery.isError && <ErrorState error={userQuery.error} />}
      {reposQuery.isError && <ErrorState error={reposQuery.error} />}

      {(userQuery.isLoading || reposQuery.isLoading) && <Skeleton rows={8} />}

      {userQuery.data && (
        <div className="profile-card">
          <img className="avatar" src={userQuery.data.avatar_url} alt={userQuery.data.login} />
          <div className="profile-info">
            <div className="profile-name">{userQuery.data.name ?? userQuery.data.login}</div>
            {userQuery.data.bio && <div className="profile-bio">{userQuery.data.bio}</div>}
            <a className="profile-link" href={userQuery.data.html_url} target="_blank" rel="noreferrer">
              Open on GitHub
            </a>
          </div>
        </div>
      )}

      {reposQuery.isLoading && <Skeleton rows={8} />}

      {!reposQuery.isLoading && !reposQuery.isError && repos.length > 0 && (
        <>
          <div className="repos">
            {repos.map((r) => (
              <div key={r.id} className="repo-card">
                <div className="repo-main">
                  <div className="repo-name">{r.name}</div>

                  {r.description && <div className="repo-desc">{r.description}</div>}

                  {/* <div className="repo-meta">
                    <span>⭐ {r.stargazers_count}</span>
                    <span>🍴 {r.forks_count}</span>
                    <span>🐞 {r.open_issues_count}</span>
                    {r.language && <span>{r.language}</span>}
                  </div> */}
                </div>

                <Link
                  to={`/repo/${r.owner.login}/${r.name}`}
                  state={{ from: location.pathname + location.search }}
                  className="nav-link"
                >
                  Open
                </Link>

              </div>
            ))}
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPrev={goPrev}
            onNext={goNext}
          />
        </>
      )}

      {!reposQuery.isLoading && !reposQuery.isError && repos.length === 0 && (
        <div className="muted">No repositories found.</div>
      )}

    </div>
  );
};
