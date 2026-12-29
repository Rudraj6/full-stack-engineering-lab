import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronRight,
  Copy,
  FileCode2,
  List,
  PanelRightClose,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import jsx from "react-syntax-highlighter/dist/esm/languages/prism/jsx";
import javascript from "react-syntax-highlighter/dist/esm/languages/prism/javascript";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import json from "react-syntax-highlighter/dist/esm/languages/prism/json";
import markup from "react-syntax-highlighter/dist/esm/languages/prism/markup";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
SyntaxHighlighter.registerLanguage("jsx", jsx);
SyntaxHighlighter.registerLanguage("javascript", javascript);
SyntaxHighlighter.registerLanguage("js", javascript);
SyntaxHighlighter.registerLanguage("bash", bash);
SyntaxHighlighter.registerLanguage("json", json);
SyntaxHighlighter.registerLanguage("html", markup);
SyntaxHighlighter.registerLanguage("xml", markup);
SyntaxHighlighter.registerLanguage("css", css);
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useHub } from "../data/HubContext.jsx";
import OriginalRevisionPreview from "../components/OriginalRevisionPreview.jsx";

function makeSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}
function CodeBlock({ children, className = "" }) {
  const [copied, setCopied] = useState(false);
  const lang = /language-([\w-]+)/.exec(className)?.[1] || "text";
  const code = String(children).replace(/\n$/, "");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="code-shell">
      <div className="code-toolbar">
        <span>
          <i /> {lang}
        </span>
        <button onClick={copy} aria-label="Copy code">
          <Check size={14} />
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <SyntaxHighlighter
        language={lang}
        style={oneDark}
        PreTag="div"
        customStyle={{
          margin: 0,
          borderRadius: 0,
          background: "#111820",
          fontSize: "13px",
          lineHeight: 1.7,
          padding: "20px 22px",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
function TableOfContents({ headings }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-80px 0px -70% 0px" },
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [headings]);
  return (
    <nav className="toc-nav">
      <span className="eyebrow">ON THIS PAGE</span>
      {headings.length ? (
        headings.map((h) => (
          <a
            key={h.id}
            className={`${h.level === 3 ? "toc-child" : ""} ${active === h.id ? "is-active" : ""}`}
            href={`#${h.id}`}
          >
            {h.text}
          </a>
        ))
      ) : (
        <p>No headings detected.</p>
      )}
    </nav>
  );
}
export default function RevisionPage() {
  const { revisionId } = useParams();
  const { revisions, tracks, bookmarks, setBookmarks, recent, setRecent } =
    useHub();
  const [content, setContent] = useState("");
  const [loadError, setLoadError] = useState("");
  const [tocOpen, setTocOpen] = useState(true);
  const r = revisions.find((x) => x.id === revisionId);
  const contentUrl = r?.contentUrl;
  const navigate = useNavigate();
  useEffect(() => {
    if (!contentUrl) return;
    let live = true;
    setContent("");
    setLoadError("");
    fetch(contentUrl)
      .then((res) => {
        if (!res.ok) throw new Error("Revision document could not be loaded.");
        return res.text();
      })
      .then((text) => {
        if (live) {
          setContent(text);
        }
      })
      .catch((e) => live && setLoadError(e.message));
    setRecent((prev) =>
      [revisionId, ...prev.filter((x) => x !== revisionId)].slice(0, 12),
    );
    return () => {
      live = false;
    };
  }, [contentUrl, revisionId, r?.format, setRecent]);
  const headings = useMemo(() => {
    if (r?.format !== "md") return [];
    return content.split("\n").flatMap((line) => {
      const m = /^(#{1,3})\s+(.+?)\s*#*\s*$/.exec(line);
      return m
        ? [
            {
              level: m[1].length,
              text: m[2].replace(/[`*_]/g, ""),
              id: makeSlug(m[2].replace(/[`*_]/g, "")),
            },
          ]
        : [];
    });
  }, [content, r]);
  if (!r)
    return (
      <main className="page-wrap">
        <h1>Revision item not found</h1>
        <Link to="/">Return to overview</Link>
      </main>
    );
  const track = tracks.find((t) => t.id === r.trackId);
  const learningGuide = r.learningGuide || r.module?.learningGuide;
  const list = revisions.filter((x) => x.trackId === r.trackId);
  const i = list.findIndex((x) => x.id === r.id);
  const saved = bookmarks.includes(r.id);
  function toggleBookmark() {
    setBookmarks(
      saved ? bookmarks.filter((id) => id !== r.id) : [r.id, ...bookmarks],
    );
  }
  const components = {
    h1: ({ children }) => <h1 id={makeSlug(String(children))}>{children}</h1>,
    h2: ({ children }) => <h2 id={makeSlug(String(children))}>{children}</h2>,
    h3: ({ children }) => <h3 id={makeSlug(String(children))}>{children}</h3>,
    pre: ({ children }) => children,
    code: ({ children, className, ...props }) =>
      className ? (
        <CodeBlock className={className}>{children}</CodeBlock>
      ) : (
        <code className="inline-code" {...props}>
          {children}
        </code>
      ),
    a: ({ href, children, ...props }) => (
      <a
        href={href}
        {...props}
        rel={href?.startsWith("http") ? "noreferrer" : undefined}
        target={href?.startsWith("http") ? "_blank" : undefined}
      >
        {children}
      </a>
    ),
    table: ({ children }) => (
      <div className="table-scroll">
        <table>{children}</table>
      </div>
    ),
  };
  return (
    <div
      className={`revision-layout page-wrap ${tocOpen ? "toc-visible" : "toc-hidden"}`}
    >
      <main className="revision-main">
        <div className="breadcrumbs">
          <Link to="/">Overview</Link>
          <ChevronRight size={14} />
          <Link to={`/tracks/${r.trackId}`}>{track?.title}</Link>
          <ChevronRight size={14} />
          <span>{r.module?.title}</span>
        </div>
        <Link
          to={`/tracks/${r.trackId}/modules/${r.module?.id}`}
          className="back-link"
        >
          <ArrowLeft size={15} /> Back to module
        </Link>
        <header className="revision-heading">
          <div className="revision-heading-meta">
            <span className="eyebrow">{track?.title}</span>
            <span className={`format-pill format-${r.format}`}>
              {r.format === "md"
                ? "MARKDOWN REVISION"
                : r.format === "jsx"
                  ? "REACT REVISION"
                  : "CODE EXAMPLE"}
            </span>
          </div>
          <h1>{r.title}</h1>
          <p>{r.module?.title}</p>
          <div className="revision-toolbar">
            <button
              className={`bookmark-button ${saved ? "is-saved" : ""}`}
              onClick={toggleBookmark}
            >
              {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}{" "}
              {saved ? "Bookmarked" : "Bookmark this page"}
            </button>
            <button className="toc-toggle" onClick={() => setTocOpen(!tocOpen)}>
              <PanelRightClose size={16} />
              {tocOpen ? "Hide contents" : "Show contents"}
            </button>
          </div>
        </header>
        {learningGuide && (
          <section
            className="learning-guide"
            aria-labelledby="learning-guide-title"
          >
            <div className="learning-guide-heading">
              <span className="eyebrow">PEHLE SIMPLE SAMAJHO · HINGLISH</span>
              <span className="guide-language">
                Roman Hinglish · interview-ready
              </span>
            </div>
            <h2 id="learning-guide-title">{r.title} kya hai?</h2>
            <p className="guide-what">{learningGuide.what}</p>
            <div className="guide-grid">
              <section>
                <h3>Ye kyun use hota hai?</h3>
                <p>{learningGuide.why}</p>
              </section>
              <section>
                <h3>App mein kahan kaam aayega?</h3>
                <p>{learningGuide.example}</p>
              </section>
            </div>
            <div className="guide-interview">
              <span className="eyebrow">INTERVIEW MEIN AISE BOLO</span>
              <p>{learningGuide.interview}</p>
            </div>
          </section>
        )}
        {r.status === "partial" && (
          <div className="coverage-callout">
            <span>!</span>
            <p>
              <strong>Partial revision coverage</strong>This note is a
              source-linked scaffold. Use the linked lesson files to verify
              details and examples; it is not a complete independent guide yet.
            </p>
          </div>
        )}
        {loadError ? (
          <div className="missing-note large">
            {loadError}. Run content sync and rebuild the app.
          </div>
        ) : !content ? (
          <div className="page-loading">Loading revision…</div>
        ) : r.format === "md" ? (
          <article className="markdown-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSanitize]}
              components={components}
            >
              {content}
            </ReactMarkdown>
          </article>
        ) : r.format === "jsx" ? (
          <OriginalRevisionPreview source={content} />
        ) : (
          <article className="source-content">
            <div className="source-callout">
              <FileCode2 size={18} />
              <p>
                Is code file mein standard revision sections nahi mile. Original
                source neeche readable form mein available hai.
              </p>
            </div>
            <CodeBlock className="language-jsx">{content}</CodeBlock>
            <p className="source-original">
              <a
                href={`https://github.com/Rudraj6/full-stack-engineering-lab/blob/main/${r.sourcePath.split("/").map(encodeURIComponent).join("/")}`}
                target="_blank"
                rel="noreferrer"
              >
                Open original JSX page on GitHub <ArrowRight size={14} />
              </a>
            </p>
          </article>
        )}
        <footer className="revision-pagination">
          {i > 0 ? (
            <Link to={`/revision/${list[i - 1].id}`}>
              <ArrowLeft size={16} />
              <span>
                <small>PREVIOUS</small>
                {list[i - 1].title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {i < list.length - 1 ? (
            <Link className="next-revision" to={`/revision/${list[i + 1].id}`}>
              <span>
                <small>NEXT</small>
                {list[i + 1].title}
              </span>
              <ArrowRight size={16} />
            </Link>
          ) : (
            <span />
          )}
        </footer>
      </main>
      <aside className={`revision-toc ${tocOpen ? "" : "toc-closed"}`}>
        <TableOfContents headings={headings} />
      </aside>
    </div>
  );
}
