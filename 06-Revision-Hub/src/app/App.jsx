import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "../components/layout/AppShell.jsx";
import ErrorBoundary from "../components/common/ErrorBoundary.jsx";
const DashboardPage = lazy(() => import("../pages/DashboardPage.jsx"));
const TrackPage = lazy(() => import("../pages/TrackPage.jsx"));
const ModulePage = lazy(() => import("../pages/ModulePage.jsx"));
const RevisionPage = lazy(() => import("../pages/RevisionPage.jsx"));
const CollectionPage = lazy(() => import("../pages/CollectionPage.jsx"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage.jsx"));

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell>
        <Suspense
          fallback={<div className="page-loading">Loading workspace…</div>}
        >
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/tracks" element={<Navigate to="/" replace />} />
            <Route path="/tracks/:trackId" element={<TrackPage />} />
            <Route
              path="/tracks/:trackId/modules/:moduleId"
              element={<ModulePage />}
            />
            <Route path="/revision/:revisionId" element={<RevisionPage />} />
            <Route
              path="/bookmarks"
              element={<CollectionPage kind="bookmarks" />}
            />
            <Route path="/recent" element={<CollectionPage kind="recent" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AppShell>
    </ErrorBoundary>
  );
}
