import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useHub } from "../../data/HubContext.jsx";

export default function SearchBox({ compact = false }) {
  const { revisions, tracks } = useHub();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [trackFilter, setTrackFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return revisions
      .map((r) => {
        const raw =
          r.contentText || `${r.title} ${r.trackTitle} ${r.module?.title}`;
        const at = q ? raw.toLowerCase().indexOf(q) : -1;
        return {
          ...r,
          at,
          excerpt:
            at < 0
              ? `${r.trackTitle} · ${r.module?.title || ""}`
              : raw
                  .slice(
                    Math.max(0, at - 55),
                    Math.min(raw.length, at + q.length + 100),
                  )
                  .replace(/\s+/g, " "),
        };
      })
      .filter(
        (r) =>
          (!q ||
            `${r.title} ${r.trackTitle} ${r.module?.title} ${r.contentText || ""}`
              .toLowerCase()
              .includes(q)) &&
          (trackFilter === "all" || r.trackId === trackFilter) &&
          (formatFilter === "all" || r.format === formatFilter) &&
          (statusFilter === "all" || r.status === statusFilter),
      )
      .slice(0, 9);
  }, [query, revisions, trackFilter, formatFilter, statusFilter]);
  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(
    () => setSelected(0),
    [query, trackFilter, formatFilter, statusFilter],
  );
  function choose(index) {
    const target = results[index];
    if (target) {
      navigate(`/revision/${target.id}`);
      setOpen(false);
    }
  }
  return (
    <>
      <button
        className={`search-trigger ${compact ? "compact" : ""}`}
        onClick={() => setOpen(true)}
        aria-label="Search revision content"
      >
        <Search size={17} />
        <span>Search topics, concepts, code…</span>
        <kbd>Ctrl K</kbd>
      </button>
      {open && (
        <div
          className="search-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <section
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search revision content"
          >
            <div className="search-input-wrap">
              <Search size={19} />
              <input
                autoFocus
                placeholder="Search topics, concepts, code…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelected((n) =>
                      Math.min(n + 1, Math.max(0, results.length - 1)),
                    );
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelected((n) => Math.max(n - 1, 0));
                  }
                  if (e.key === "Enter") choose(selected);
                }}
              />
              <button
                className="icon-button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
              >
                <X size={18} />
              </button>
            </div>
            <div className="search-filters">
              <label>
                TRACK
                <select
                  value={trackFilter}
                  onChange={(e) => setTrackFilter(e.target.value)}
                >
                  <option value="all">All tracks</option>
                  {tracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                FORMAT
                <select
                  value={formatFilter}
                  onChange={(e) => setFormatFilter(e.target.value)}
                >
                  <option value="all">All formats</option>
                  <option value="md">Markdown</option>
                  <option value="jsx">React JSX</option>
                  <option value="js">JavaScript</option>
                </select>
              </label>
              <label>
                COVERAGE
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All statuses</option>
                  <option value="available">Available</option>
                  <option value="partial">Partial</option>
                  <option value="missing">Missing</option>
                </select>
              </label>
            </div>
            <div className="search-results">
              {query && results.length === 0 ? (
                <p className="empty-copy">
                  No results for “{query}”. Try a track or concept name.
                </p>
              ) : (
                results.map((r, i) => (
                  <Link
                    key={r.id}
                    to={`/revision/${r.id}`}
                    onClick={() => setOpen(false)}
                    className={`search-result ${selected === i ? "is-selected" : ""}`}
                  >
                    <span className="result-type">
                      {r.format === "md" ? "REVISION NOTE" : "SOURCE PAGE"} ·{" "}
                      {r.trackTitle}
                    </span>
                    <strong>{r.title}</strong>
                    <small>
                      {r.module?.title} · {r.excerpt}
                    </small>
                    <ArrowUpRight size={16} />
                  </Link>
                ))
              )}
              {!query && !results.length && (
                <p className="empty-copy">
                  No revision entries match these filters.
                </p>
              )}
              {!query && results.length > 0 && (
                <p className="search-hint">
                  Start typing to search content. ↑ ↓ moves through results ·
                  Enter opens · Ctrl K opens search
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
