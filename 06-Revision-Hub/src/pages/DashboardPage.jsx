import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  FileCode2,
  Layers3,
  Sparkles,
} from "lucide-react";
import { useHub } from "../data/HubContext.jsx";
import { EmptyState, TrackCard } from "../components/common/UI.jsx";

export default function DashboardPage() {
  const { tracks, modules, revisions, bookmarks, recent, loading, error } =
    useHub();
  const navigate = useNavigate();
  if (loading)
    return (
      <div className="page-loading">Preparing your revision workspace…</div>
    );
  if (error)
    return (
      <EmptyState
        title="Revision content unavailable"
        detail={error}
        action={
          <p>
            Run <code>npm run sync:content</code> from the Revision Hub folder.
          </p>
        }
      />
    );
  const partial = modules.filter((m) => m.status === "partial").length;
  const available = revisions.length;
  return (
    <div className="dashboard-page page-wrap">
      <section className="welcome-panel">
        <div className="welcome-copy">
          <span className="eyebrow">
            <Sparkles size={14} /> YOUR ENGINEERING WORKSPACE
          </span>
          <h1>
            Build understanding.
            <br />
            <em>Keep it close.</em>
          </h1>
          <p>
            Your learning notes, examples, and interview refreshers gathered
            into one quiet place to think.
          </p>
          <div className="welcome-actions">
            <Link to="/tracks/javascript" className="button button-light">
              Continue revising <ArrowRight size={16} />
            </Link>
            <span className="welcome-note">
              <CircleDot size={13} /> Content synced from your repository
            </span>
          </div>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-center">
            <Layers3 size={34} />
          </div>
          <span className="orbit-chip chip-js">JS</span>
          <span className="orbit-chip chip-react">R</span>
          <span className="orbit-chip chip-node">N</span>
          <span className="orbit-chip chip-code">{}</span>
        </div>
        <div className="welcome-index">
          REVISION HUB <b>—</b> 01 / 05
        </div>
      </section>
      <section className="stats-grid" aria-label="Repository overview">
        <div className="metric-card">
          <span className="metric-icon mint">
            <Layers3 size={17} />
          </span>
          <span className="metric-label">LEARNING TRACKS</span>
          <strong>{tracks.length.toString().padStart(2, "0")}</strong>
          <small>Distinct engineering paths</small>
        </div>
        <div className="metric-card">
          <span className="metric-icon blue">
            <BookOpen size={17} />
          </span>
          <span className="metric-label">MODULES</span>
          <strong>{modules.length.toString().padStart(2, "0")}</strong>
          <small>Across the repository</small>
        </div>
        <div className="metric-card">
          <span className="metric-icon lilac">
            <FileCode2 size={17} />
          </span>
          <span className="metric-label">REVISION ITEMS</span>
          <strong>{available.toString().padStart(2, "0")}</strong>
          <small>Markdown and JSX source pages</small>
        </div>
        <div className="metric-card">
          <span className="metric-icon amber">
            <CheckCircle2 size={17} />
          </span>
          <span className="metric-label">PARTIAL COVERAGE</span>
          <strong>{partial.toString().padStart(2, "0")}</strong>
          <small>Notes need deeper walkthroughs</small>
        </div>
      </section>
      <div className="dashboard-grid">
        <section className="tracks-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURRICULUM MAP</span>
              <h2>Your learning tracks</h2>
              <p>Choose a path to see its modules and revision material.</p>
            </div>
            <Link to="/tracks/javascript" className="text-link">
              Browse tracks <ArrowRight size={15} />
            </Link>
          </div>
          <div className="track-card-grid">
            {tracks.map((t) => (
              <TrackCard
                key={t.id}
                track={t}
                modules={modules.filter((m) => m.trackId === t.id)}
              />
            ))}
          </div>
        </section>
        <aside className="dashboard-aside">
          <section className="aside-panel">
            <div className="aside-heading">
              <span className="aside-icon">
                <BookMarked size={17} />
              </span>
              <div>
                <h3>Recently viewed</h3>
                <p>Your local reading history</p>
              </div>
              <Link to="/recent" aria-label="View all recently viewed">
                <ArrowRight size={16} />
              </Link>
            </div>
            {recent.length ? (
              <div className="aside-links">
                {recent.slice(0, 4).map((id, i) => {
                  const r = revisions.find((x) => x.id === id);
                  return r ? (
                    <Link key={id} to={`/revision/${id}`}>
                      <span className="recent-number">0{i + 1}</span>
                      <span>
                        <strong>{r.title}</strong>
                        <small>{r.trackTitle}</small>
                      </span>
                      <ChevronRight size={15} />
                    </Link>
                  ) : null;
                })}
              </div>
            ) : (
              <p className="aside-empty">
                Open a revision and it will show up here.
              </p>
            )}
          </section>
          <section className="aside-panel bookmark-panel">
            <div className="aside-heading">
              <span className="aside-icon bookmark-icon">
                <Bookmark size={17} />
              </span>
              <div>
                <h3>Your bookmarks</h3>
                <p>Saved in this browser</p>
              </div>
              <Link to="/bookmarks" aria-label="View bookmarks">
                <ArrowRight size={16} />
              </Link>
            </div>
            {bookmarks.length ? (
              <div className="bookmark-count">
                <strong>{bookmarks.length.toString().padStart(2, "0")}</strong>
                <span>saved revision pages</span>
              </div>
            ) : (
              <p className="aside-empty">
                Save a useful page with the bookmark button in its reader.
              </p>
            )}
          </section>
          <div className="integrity-note">
            <span className="integrity-dot" />
            <p>
              <strong>Honest coverage</strong>Some repository notes are still
              partial. We label them so you know where more study is needed.
            </p>
          </div>
        </aside>
      </div>
      <section className="quick-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">PICK UP A THREAD</span>
            <h2>Start with a concept</h2>
          </div>
        </div>
        <div className="quick-topics">
          {revisions.slice(0, 6).map((r) => (
            <button key={r.id} onClick={() => navigate(`/revision/${r.id}`)}>
              <span>
                {r.trackId === "javascript"
                  ? "JS"
                  : r.trackTitle.slice(0, 2).toUpperCase()}
              </span>
              {r.title}
              <ArrowRight size={14} />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
