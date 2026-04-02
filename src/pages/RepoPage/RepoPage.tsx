import { useMemo } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { githubApi } from "../../api/github";
import { ErrorState } from "../../components/ErrorState/ErrorState";
import { Skeleton } from "../../components/Skeleton/Skeleton";
import { Pagination } from "../../components/Pagination/Pagination";
import "./RepoPage.css";

const PER_PAGE = 10;

export const RepoPage = () => {
  const { owner = "", repo = "" } = useParams();
  const [params, setParams] = useSearchParams();

  const pageParam = Number(params.get("page") ?? "1");
  const page = Number.isFinite(pageParam) && pageParam > 0 ? pageParam : 1;

  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";

  const enabled = Boolean(owner && repo);

  const repoQuery = useQuery({
    queryKey: ["repo", owner, repo],
    queryFn: () => githubApi.getRepo(owner, repo),
    enabled,
  });

  const issuesQuery = useQuery({
    queryKey: ["repoIssues", owner, repo, page, PER_PAGE],
    queryFn: () => githubApi.getRepoIssues(owner, repo, page, PER_PAGE),
    enabled,
    placeholderData: (prev) => prev,
  });

  const issues = issuesQuery.data ?? [];
  const hasNext = issues.length === PER_PAGE;
  const hasPrev = page > 1;

  const goPrev = () => {
    if (!hasPrev) return;
    setParams({ page: String(page - 1) });
  };

  const goNext = () => {
    if (!hasNext) return;
    setParams({ page: String(page + 1) });
  };

  const subtitle = useMemo(() => {
    if (repoQuery.isLoading) return "Loading repository…";
    if (!repoQuery.data) return "";
    const r = repoQuery.data;
    return `${r.stargazers_count} stars · ${r.forks_count} forks · ${r.open_issues_count} open issues`;
  }, [repoQuery.isLoading, repoQuery.data]);

  if (!enabled) return <div className="repo-page">No repository selected.</div>;

  return (
    <div className="repo-page">
      <div className="repo-top">
        <Link to={from} className="back-link">
          ← Back
        </Link>

        <h1 className="repo-title">
          {owner} / {repo}
        </h1>
        <div className="repo-subtitle">{subtitle}</div>
      </div>

      {repoQuery.isError && <ErrorState error={repoQuery.error} />}
      {issuesQuery.isError && <ErrorState error={issuesQuery.error} />}

      {(repoQuery.isLoading || issuesQuery.isLoading) && <Skeleton rows={8} />}

      {repoQuery.data && (
        <div className="repo-card">
          <div className="repo-card-main">
            <div className="repo-card-name">{repoQuery.data.full_name ?? `${owner}/${repo}`}</div>
            {repoQuery.data.description && (
              <div className="repo-card-desc">{repoQuery.data.description}</div>
            )}

            <a
              className="repo-gh-link"
              href={repoQuery.data.html_url}
              target="_blank"
              rel="noreferrer"
            >
              Open on GitHub
            </a>
          </div>
        </div>
      )}

      {!issuesQuery.isLoading && !issuesQuery.isError && (
        <>
          <h2 className="issues-title">Open issues</h2>

          {issues.length === 0 ? (
            <div className="muted">No open issues.</div>
          ) : (
            <div className="issues">
              {issues
                .map((i) => (
                  <div key={i.id} className="issue-row">
                    <div className="issue-main">
                      <div className="issue-title">
                        #{i.number} · {i.title}
                      </div>
                      <div className="issue-meta">
                        <a href={i.user.html_url} target="_blank" rel="noreferrer">
                          {i.user.login}
                        </a>
                        <span>💬 {i.comments}</span>
                      </div>
                    </div>

                    <a className="issue-link" href={i.html_url} target="_blank" rel="noreferrer">
                      View
                    </a>
                  </div>
                ))}
            </div>
          )}

          <Pagination
            page={page}
            totalPages={hasNext ? page + 1 : page} // чисто для відображення
            onPrev={goPrev}
            onNext={goNext}
          />
        </>
      )}
    </div>
  );
};
