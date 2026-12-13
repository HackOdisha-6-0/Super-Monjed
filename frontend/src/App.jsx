import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./lib/auth.jsx";
import { ThemeProvider } from "./lib/theme.jsx";
import { NavLoadProvider } from "./components/PageLoader.jsx";
import AppLayout from "./components/AppLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Landing from "./pages/Landing.jsx";
import SwarmBeacon from "./components/SwarmBeacon.jsx";
const MapPage = lazy(() => import("./pages/Map.jsx"));
const ReportPage = lazy(() => import("./pages/Report.jsx"));
const HelpPage = lazy(() => import("./pages/Help.jsx"));
const TrendsPage = lazy(() => import("./pages/Trends.jsx"));
const AboutPage = lazy(() => import("./pages/About.jsx"));
const ContactPage = lazy(() => import("./pages/Contact.jsx"));
const VolunteerAuthPage = lazy(() => import("./pages/Volunteer.jsx"));
const VolunteerDashboardPage = lazy(() => import("./pages/VolunteerDashboard.jsx"));
const AdminLoginPage = lazy(() => import("./pages/AdminLogin.jsx"));
const AdminPage = lazy(() => import("./pages/Admin.jsx"));
const RescueRobotPage = lazy(() => import("./pages/RescueRobot.jsx"));
const HealthcarePage = lazy(() => import("./pages/Healthcare.jsx"));
const SwarmPage = lazy(() => import("./pages/Swarm.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <NavLoadProvider>
          <Suspense
            fallback={
              <div className="min-h-screen bg-night text-mist grid place-items-center text-sm">
                Loading…
              </div>
            }
          >
          <Routes>
            <Route path="/" element={<Landing />} />

            <Route element={<ProtectedRoute role="volunteer" loginTo="/volunteer" />}>
              <Route
                path="/volunteer/dashboard"
                element={<VolunteerDashboardPage />}
              />
            </Route>
            <Route element={<ProtectedRoute role="admin" loginTo="/volunteer" />}>
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/admin/rescue-robot" element={<RescueRobotPage />} />
              <Route
                path="/admin/simulation"
                element={<Navigate to="/admin/rescue-robot" replace />}
              />
            </Route>

            <Route element={<AppLayout />}>
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              {/* Member login/signup removed: everyone goes straight to the public map */}
              <Route path="/login" element={<Navigate to="/map" replace />} />
              <Route path="/volunteer" element={<VolunteerAuthPage />} />
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Help is public (no login required) */}
              <Route path="/help" element={<HelpPage />} />
              <Route path="/healthcare" element={<HealthcarePage />} />
              <Route path="/swarm" element={<SwarmPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/report" element={<ReportPage />} />
              <Route path="/trends" element={<TrendsPage />} />

              {/* Legacy fleet-map sim → AI rescue robot twin */}
              <Route
                path="/simulation"
                element={<Navigate to="/admin/rescue-robot" replace />}
              />

              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
          </Suspense>
          <SwarmBeacon />
        </NavLoadProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}