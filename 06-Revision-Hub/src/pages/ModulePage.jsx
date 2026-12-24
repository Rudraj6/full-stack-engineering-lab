import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  FileCode2,
  FolderOpen,
} from "lucide-react";
import { useHub } from "../data/HubContext.jsx";
import { RevisionLink, StatusBadge } from "../components/common/UI.jsx";
export default function ModulePage() {
  const { trackId, moduleId } = useParams();
  const { tracks, modules, revisions } = useHub();
  const track = tracks.find((t) => t.id === trackId);
  const list = modules.filter((m) => m.trackId === trackId);
  const mod = list.find((m) => m.id === moduleId);
  const rs = (mod?.revisionIds || [])
    .map((id) => revisions.find((r) => r.id === id))
    .filter(Boolean);
  const idx = list.findIndex((m) => m.id === moduleId);
  if (!track || !mod)
    return (
      <main className="page-wrap">
        <h1>Module not found</h1>
        <Link to={`/tracks/${trackId}`}>Back to track</Link>
      </main>
    );
  return (
    <div className="page-wrap module-page">
      <div className="breadcrumbs">
        <Link to="/">Overview</Link>
        <ChevronRight size={14} />
        <Link to={`/tracks/${track.id}`}>{track.title}</Link>
        <ChevronRight size={14} />
        <span>{mod.title}</span>
      </div>
      <Link className="back-link" to={`/tracks/${track.id}`}>
        <ArrowLeft size={15} /> All modules
      </Link>
      <header className="module-hero">
        <span className="eyebrow">
          MODULE {String(idx + 1).padStart(2, "0")} ·{" "}
          {track.title.toUpperCase()}
        </span>
        <h1>{mod.title}</h1>
        <p>
          Review the material available for this module and jump into its source
          examples.
        </p>
        <StatusBadge status={mod.status} />
      </header>
      <div className="module-content-grid">
        <section className="content-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">REVISION MATERIAL</span>
              <h2>Available documents</h2>
            </div>
          </div>
          {rs.length ? (
            rs.map((r) => (
              <RevisionLink
                key={r.id}
                revision={r}
                track={track}
                module={mod}
              />
            ))
          ) : (
            <div className="missing-note large">
              No revision document is available for this module. The source
              material remains in the learning workspace.
            </div>
          )}
          <div className="source-folder-card">
            <span>
              <FolderOpen size={18} />
            </span>
            <div>
              <strong>Learning source folder</strong>
              <code>{mod.path}</code>
            </div>
          </div>
          {mod.sourceFiles.length > 0 && (
            <div className="source-file-list">
              <h3>Related source files</h3>
              {mod.sourceFiles.slice(0, 12).map((f) => (
                <a
                  key={f}
                  href={`https://github.com/Rudraj6/full-stack-engineering-lab/blob/main/${f.split("/").map(encodeURIComponent).join("/")}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileCode2 size={14} />
                  {f.split("/").at(-1)}
                  <span>{f}</span>
                </a>
              ))}
            </div>
          )}
        </section>
        <aside className="module-nav-card">
          <span className="eyebrow">IN THIS TRACK</span>
          <h3>Move through modules</h3>
          {idx > 0 && (
            <Link to={`/tracks/${trackId}/modules/${list[idx - 1].id}`}>
              <ArrowLeft size={15} />
              <span>
                <small>PREVIOUS</small>
                {list[idx - 1].title}
              </span>
            </Link>
          )}
          {idx < list.length - 1 && (
            <Link to={`/tracks/${trackId}/modules/${list[idx + 1].id}`}>
              <span>
                <small>NEXT</small>
                {list[idx + 1].title}
              </span>
              <ArrowRight size={15} />
            </Link>
          )}
        </aside>
      </div>
    </div>
  );
}
