import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  FileCode2,
  FolderOpen,
  Layers3,
} from "lucide-react";
import { useHub } from "../data/HubContext.jsx";
import { RevisionLink, StatusBadge } from "../components/common/UI.jsx";
export default function TrackPage() {
  const { trackId } = useParams();
  const { tracks, modules, revisions } = useHub();
  const track = tracks.find((t) => t.id === trackId);
  const items = modules.filter((m) => m.trackId === trackId);
  if (!track)
    return (
      <main className="page-wrap">
        <h1>Track not found</h1>
        <Link to="/">Back to overview</Link>
      </main>
    );
  return (
    <div className="page-wrap track-page">
      <div className="breadcrumbs">
        <Link to="/">Overview</Link>
        <ChevronRight size={14} />
        <span>{track.title}</span>
      </div>
      <header className="track-hero">
        <div className={`track-icon track-icon-${track.id}`}>
          {track.id.toUpperCase().slice(0, 2)}
        </div>
        <span className="eyebrow">LEARNING TRACK</span>
        <h1>{track.title}</h1>
        <p>{track.description}</p>
        <div className="track-hero-meta">
          <span>
            <Layers3 size={15} /> {items.length} modules
          </span>
          <span>
            <FileCode2 size={15} />{" "}
            {revisions.filter((r) => r.trackId === trackId).length} revision
            items
          </span>
          <span>
            <FolderOpen size={15} /> Source folders linked
          </span>
        </div>
      </header>
      <section className="module-list-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">MODULE DIRECTORY</span>
            <h2>Revision sequence</h2>
            <p>
              Open a module to review its sources and available revision pages.
            </p>
          </div>
        </div>
        <div className="module-list">
          {items.map((m, i) => {
            const rs = m.revisionIds
              .map((id) => revisions.find((r) => r.id === id))
              .filter(Boolean);
            return (
              <article className="module-item" key={m.id}>
                <span className="module-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="module-details">
                  <div className="module-titleline">
                    <h3>{m.title}</h3>
                    <StatusBadge status={m.status} />
                  </div>
                  <p>
                    {rs.length
                      ? `${rs.length} revision item${rs.length === 1 ? "" : "s"} available · source folder ${m.path}`
                      : `No revision document yet · source folder ${m.path}`}
                  </p>
                  {rs.length > 0 && (
                    <div className="module-revisions">
                      {rs.map((r) => (
                        <RevisionLink
                          key={r.id}
                          revision={r}
                          track={track}
                          module={m}
                        />
                      ))}
                    </div>
                  )}
                  {!rs.length && (
                    <div className="missing-note">
                      Revision material has not been added for this module yet.
                    </div>
                  )}
                </div>
                <Link
                  className="module-open"
                  to={`/tracks/${trackId}/modules/${m.id}`}
                  aria-label={`Open ${m.title}`}
                >
                  <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
