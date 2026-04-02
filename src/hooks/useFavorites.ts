import { useCallback, useEffect, useMemo, useState } from "react";
import type { GitHubUserItem } from "../types/search";

export type FavoriteUser = Pick<GitHubUserItem, "id" | "login" | "avatar_url" | "html_url">;

const KEY = "github-explorer:favorites";

function safeParse(value: string | null): FavoriteUser[] {
  if (!value) return [];
  try {
    const data = JSON.parse(value) as unknown;
    if (!Array.isArray(data)) return [];
    return data.filter(Boolean) as FavoriteUser[];
  } catch {
    return [];
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteUser[]>(() =>
    safeParse(localStorage.getItem(KEY))
  );

  // sync -> localStorage
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favorites));
  }, [favorites]);

  const ids = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);

  const isFavorite = useCallback((id: number) => ids.has(id), [ids]);

  const add = useCallback((user: FavoriteUser) => {
    setFavorites((prev) => {
      if (prev.some((p) => p.id === user.id)) return prev;
      return [user, ...prev];
    });
  }, []);

  const remove = useCallback((id: number) => {
    setFavorites((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggle = useCallback((user: FavoriteUser) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p.id === user.id);
      if (exists) return prev.filter((p) => p.id !== user.id);
      return [user, ...prev];
    });
  }, []);

  const clear = useCallback(() => setFavorites([]), []);

  return { favorites, isFavorite, add, remove, toggle, clear };
}
