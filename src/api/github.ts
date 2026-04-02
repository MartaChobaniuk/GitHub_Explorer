import { getErrorMessage } from "../helpers/getErrorMessage";
import type { Issue, Repo } from "../types/repo";
import { ApiError, type SearchUsersResponse } from "../types/search";
import type { GitHubUser } from "../types/user";

const BASE = "https://api.github.com";

async function request<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
    },
  });

  const text = await res.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch (e) {
    console.warn("Failed to parse JSON", e);
    json = null;
  }

  if (!res.ok) {
    const msg = getErrorMessage(json) ?? res.statusText ?? "Request failed";

    throw new ApiError(res.status, msg);
  }

  return json as T;
}

export const githubApi = {
  searchUsers: (q: string, page: number, perPage = 10) =>
    request<SearchUsersResponse>(
      `${BASE}/search/users?q=${encodeURIComponent(q)}&page=${page}&per_page=${perPage}`
    ),

  getUser: (login: string) =>
    request<GitHubUser>(`${BASE}/users/${login}`),

  getUserRepos: (login: string, page: number, perPage = 10) =>
    request<Repo[]>(
      `${BASE}/users/${login}/repos?page=${page}&per_page=${perPage}&sort=updated`
    ),

  getRepo: (owner: string, repo: string) =>
    request<Repo>(`${BASE}/repos/${owner}/${repo}`),

  getRepoIssues: (owner: string, repo: string, page: number, perPage = 10) =>
    request<Issue[]>(
      `${BASE}/repos/${owner}/${repo}/issues?state=open&page=${page}&per_page=${perPage}`
    )
};