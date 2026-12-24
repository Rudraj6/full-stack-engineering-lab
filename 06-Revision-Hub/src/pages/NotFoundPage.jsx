import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <main className="not-found">
      <span className="not-found-number">404</span>
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1>That route went off track.</h1>
      <p>The page may have moved, or this revision link does not exist.</p>
      <Link to="/" className="button button-dark">
        Return to overview
      </Link>
    </main>
  );
}
