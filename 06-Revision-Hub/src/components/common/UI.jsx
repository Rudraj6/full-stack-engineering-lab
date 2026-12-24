import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, FileCode2 } from "lucide-react";
export function StatusBadge({ status }) {
  const label =
    status === "partial"
      ? "Partial"
      : status === "missing"
        ? "Missing"
        : "Available";
  return (
    <span className={`status-badge status-${status || "available"}`}>
      <i /> {label}
    </span>
  );
}
export function RevisionLink({ revision, track, module }) {
  return (
    <Link className="revision-row" to={`/revision/${revision.id}`}>
      <span className="revision-file-icon">
        <FileCode2 size={17} />
      </span>
      <span className="revision-row-main">
        <strong>{revision.title}</strong>
        <small>
          {track?.title} · {module?.title}
        </small>
      </span>
      <StatusBadge status={revision.status} />
      <ArrowRight className="row-arrow" size={16} />
    </Link>
  );
}
export function TrackCard({ track, modules, bookmarks = [] }) {
  const partial = modules.filter((m) => m.status === "partial").length;
  return (
    <Link to={`/tracks/${track.id}`} className="track-card">
      <div className={`track-icon track-icon-${track.id}`}>
        {track.id === "javascript"
          ? "JS"
          : track.id === "node"
            ? "N"
            : track.id === "express"
              ? "EX"
              : track.id === "react"
                ? "R"
                : "FE"}
      </div>
      <div className="track-card-top">
        <span className="track-card-kicker">LEARNING TRACK</span>
        <span className="card-arrow">
          <ArrowRight size={17} />
        </span>
      </div>
      <h3>{track.title}</h3>
      <p>{track.description}</p>
      <div className="track-card-stats">
        <span>
          <strong>{modules.length.toString().padStart(2, "0")}</strong> modules
        </span>
        <span className="stat-divider" />
        <span>
          <strong>
            {modules
              .reduce((n, m) => n + m.revisionIds.length, 0)
              .toString()
              .padStart(2, "0")}
          </strong>{" "}
          revisions
        </span>
      </div>
      <div className="coverage-line">
        <span>
          {partial
            ? `${partial} partial coverage`
            : "Revision material available"}
        </span>
        <span className="coverage-track">
          <i
            style={{
              width: `${modules.length ? Math.round((modules.filter((m) => m.status !== "missing").length / modules.length) * 100) : 0}%`,
            }}
          />
        </span>
      </div>
    </Link>
  );
}
export function EmptyState({ icon: Icon = Bookmark, title, detail, action }) {
  return (
    <section className="empty-state">
      <span>
        <Icon size={21} />
      </span>
      <h3>{title}</h3>
      <p>{detail}</p>
      {action}
    </section>
  );
}
