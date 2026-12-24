import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Atom,
  BookOpen,
  Bookmark,
  Braces,
  ChevronRight,
  Command,
  FileCode2,
  Github,
  Menu,
  Moon,
  Network,
  PanelLeftClose,
  PanelsTopLeft,
  Search,
  Server,
  Sun,
  X,
} from "lucide-react";
import { useHub } from "../../data/HubContext.jsx";
import SearchBox from "../search/SearchBox.jsx";
const icons = {
  javascript: Braces,
  node: Server,
  express: Network,
  react: Atom,
  frontend: PanelsTopLeft,
};

function SidebarContent({ close }) {
  const { tracks, modules, bookmarks, revisions } = useHub();
  const count = (id) => modules.filter((m) => m.trackId === id).length;
  const bookmarkCount = bookmarks.length;
  return (
    <>
      <Link to="/" onClick={close} className="brand">
        <span className="brand-mark">
          <Command size={21} />
        </span>
        <span>
          <strong>Full Stack Lab</strong>
          <small>REVISION HUB</small>
        </span>
      </Link>
      <div className="side-label">WORKSPACE</div>
      <nav className="primary-nav">
        <NavLink to="/" end onClick={close}>
          <PanelLeftClose size={17} /> Overview
        </NavLink>
        <NavLink to="/bookmarks" onClick={close}>
          <Bookmark size={17} /> Bookmarks
          <span className="nav-count">{bookmarkCount}</span>
        </NavLink>
        <NavLink to="/recent" onClick={close}>
          <BookOpen size={17} /> Recently viewed
        </NavLink>
      </nav>
      <div className="side-label track-label">LEARNING TRACKS</div>
      <nav className="track-nav">
        {tracks.map((t) => {
          const Icon = icons[t.id] || FileCode2;
          return (
            <NavLink key={t.id} to={`/tracks/${t.id}`} onClick={close}>
              <Icon size={17} />
              <span>{t.title.replace(" Interview Lab", "")}</span>
              <span className="nav-count">{count(t.id)}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="sidebar-bottom">
        <a
          href="https://github.com/Rudraj6/full-stack-engineering-lab"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} /> Repository <span>↗</span>
        </a>
        <small>{revisions.length} indexed revision items</small>
      </div>
    </>
  );
}
export default function AppShell({ children }) {
  const { tracks, modules, revisions, theme, setTheme } = useHub();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setMobileOpen(false), [location.pathname]);
  const pageLabel = useMemo(() => {
    if (location.pathname === "/") return "Overview";
    if (location.pathname.startsWith("/bookmarks")) return "Bookmarks";
    if (location.pathname.startsWith("/recent")) return "Recently viewed";
    const parts = location.pathname.split("/");
    if (parts[1] === "revision")
      return (
        revisions.find((r) => r.id === parts[2])?.title || "Revision reader"
      );
    if (parts[3] === "modules")
      return (
        modules.find((m) => m.trackId === parts[2] && m.id === parts[4])
          ?.title || "Learning module"
      );
    const id = parts[2];
    return tracks.find((t) => t.id === id)?.title || "Not found";
  }, [location.pathname, tracks, modules, revisions]);
  useEffect(() => {
    document.title = `${pageLabel} · Revision Hub`;
  }, [pageLabel]);
  return (
    <div className="app-frame">
      <aside className="desktop-sidebar">
        <SidebarContent />
      </aside>
      <div className={`mobile-sidebar ${mobileOpen ? "is-open" : ""}`}>
        <button
          className="mobile-scrim"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
        />
        <aside>
          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X />
          </button>
          <SidebarContent close={() => setMobileOpen(false)} />
        </aside>
      </div>
      <main className="main-column">
        <header className="topbar">
          <button
            className="mobile-menu icon-button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={21} />
          </button>
          <div className="topbar-page">
            <span className="topbar-kicker">YOUR WORKSPACE</span>
            <strong>{pageLabel}</strong>
          </div>
          <div className="topbar-actions">
            <SearchBox compact />
            <button
              className="icon-button theme-toggle"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <a
              className="top-github"
              href="https://github.com/Rudraj6/full-stack-engineering-lab"
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub repository"
            >
              <Github size={18} />
            </a>
          </div>
        </header>
        <div className="page-scroll">{children}</div>
      </main>
    </div>
  );
}
