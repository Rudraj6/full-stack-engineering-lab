import { createContext, useContext, useEffect, useMemo, useState } from "react";

const HubContext = createContext(null);
const readList = (key) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export function HubProvider({ children }) {
  const [index, setIndex] = useState(null);
  const [error, setError] = useState("");
  const [bookmarks, setBookmarks] = useState(() =>
    readList("revision-hub-bookmarks"),
  );
  const [recent, setRecent] = useState(() => readList("revision-hub-recent"));
  const [theme, setTheme] = useState(
    () => localStorage.getItem("revision-hub-theme") || "light",
  );
  useEffect(() => {
    let live = true;
    fetch("/content/index.json")
      .then((r) => {
        if (!r.ok) throw new Error("Content index is unavailable");
        return r.json();
      })
      .then(async (data) => {
        const all = data.tracks.flatMap((t) => t.revisions);
        const loaded = await Promise.all(
          all.map(async (r) => {
            try {
              const response = await fetch(r.contentUrl);
              if (!response.ok) throw new Error();
              return { ...r, contentText: await response.text() };
            } catch {
              return { ...r, contentText: "" };
            }
          }),
        );
        const byId = new Map(loaded.map((r) => [r.id, r]));
        data.tracks = data.tracks.map((t) => ({
          ...t,
          revisions: t.revisions.map((r) => byId.get(r.id)),
        }));
        if (live) setIndex(data);
      })
      .catch((e) => live && setError(e.message));
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    localStorage.setItem("revision-hub-bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);
  useEffect(() => {
    localStorage.setItem("revision-hub-recent", JSON.stringify(recent));
  }, [recent]);
  useEffect(() => {
    localStorage.setItem("revision-hub-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const value = useMemo(() => {
    const tracks = index?.tracks || [];
    const modules = tracks.flatMap((t) =>
      t.modules.map((m) => ({ ...m, trackId: t.id, trackTitle: t.title })),
    );
    const revisions = tracks.flatMap((t) =>
      t.revisions.map((r) => ({
        ...r,
        trackId: t.id,
        trackTitle: t.title,
        module: t.modules.find((m) => m.revisionIds.includes(r.id)),
      })),
    );
    return {
      loading: !index && !error,
      error,
      tracks,
      modules,
      revisions,
      bookmarks,
      setBookmarks,
      recent,
      setRecent,
      theme,
      setTheme,
    };
  }, [index, error, bookmarks, recent, theme]);
  return <HubContext.Provider value={value}>{children}</HubContext.Provider>;
}
export function useHub() {
  const value = useContext(HubContext);
  if (!value) throw new Error("useHub must be used within HubProvider");
  return value;
}
