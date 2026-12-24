import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, Clock3 } from "lucide-react";
import { useHub } from "../data/HubContext.jsx";
import { EmptyState, RevisionLink } from "../components/common/UI.jsx";
export default function CollectionPage({ kind }) {
  const { revisions, tracks, bookmarks, recent } = useHub();
  const ids = kind === "bookmarks" ? bookmarks : recent;
  const list = ids
    .map((id) => revisions.find((r) => r.id === id))
    .filter(Boolean);
  const title = kind === "bookmarks" ? "Bookmarks" : "Recently viewed";
  const Icon = kind === "bookmarks" ? Bookmark : Clock3;
  return (
    <div className="page-wrap collection-page">
      <div className="breadcrumbs">
        <Link to="/">Overview</Link>
        <span>›</span>
        <span>{title}</span>
      </div>
      <span className="eyebrow">PERSONAL WORKSPACE</span>
      <h1>{title}</h1>
      <p className="collection-intro">
        {kind === "bookmarks"
          ? "The revision pages you saved in this browser."
          : "The revision pages you opened most recently, stored locally on this device."}
      </p>
      {list.length ? (
        <div className="collection-list">
          {list.map((r) => (
            <RevisionLink
              key={r.id}
              revision={r}
              track={tracks.find((t) => t.id === r.trackId)}
              module={r.module}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Icon}
          title={
            kind === "bookmarks" ? "Nothing saved yet" : "No recent pages yet"
          }
          detail={
            kind === "bookmarks"
              ? "Bookmark a revision page to keep it close for your next study session."
              : "Open any revision item and it will appear here."
          }
          action={
            <Link className="button button-dark" to="/">
              Explore the curriculum <ArrowRight size={15} />
            </Link>
          }
        />
      )}
      <p className="local-note">
        Stored in this browser only. It does not sync between devices.
      </p>
    </div>
  );
}
