export type GitHubUserItem = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
};

export type SearchUsersResponse = {
  total_count: number;
  items: GitHubUserItem[];
};

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}