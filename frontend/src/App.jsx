import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Overview from "./pages/Overview";
import Participation from "./pages/Participation";
import PaidVsUnpaid from "./pages/PaidVsUnpaid";
import Sectors from "./pages/Sectors";
import Companies from "./pages/Companies";
import Skills from "./pages/Skills";
import Stories from "./pages/Stories";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ApplicationTracker from "./pages/ApplicationTracker";
import ReviewsPage from "./pages/ReviewsPage";
import Profile from "./pages/Profile";
import Programs from "./pages/Programs";
import ProgramDetail from "./pages/ProgramDetail";
import CompanyDetail from "./pages/CompanyDetail";
import TalentProfiles from "./pages/TalentProfiles";
import TalentApply from "./pages/TalentApply";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Dashboard />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/tracker"
          element={
            <ProtectedRoute>
              <MainLayout>
                <ApplicationTracker />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Profile />
              </MainLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/talent/apply"
          element={
            <ProtectedRoute>
              <MainLayout>
                <TalentApply />
              </MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={
            <MainLayout>
              <Overview />
            </MainLayout>
          }
        />
        <Route
          path="/participation"
          element={
            <MainLayout>
              <Participation />
            </MainLayout>
          }
        />
        <Route
          path="/paid-vs-unpaid"
          element={
            <MainLayout>
              <PaidVsUnpaid />
            </MainLayout>
          }
        />
        <Route
          path="/sectors"
          element={
            <MainLayout>
              <Sectors />
            </MainLayout>
          }
        />
        <Route
          path="/companies"
          element={
            <MainLayout>
              <Companies />
            </MainLayout>
          }
        />
        <Route
          path="/companies/:companySlug"
          element={
            <MainLayout>
              <CompanyDetail />
            </MainLayout>
          }
        />
        <Route
          path="/programs"
          element={
            <MainLayout>
              <Programs />
            </MainLayout>
          }
        />
        <Route
          path="/programs/:programSlug"
          element={
            <MainLayout>
              <ProgramDetail />
            </MainLayout>
          }
        />
        <Route
          path="/skills"
          element={
            <MainLayout>
              <Skills />
            </MainLayout>
          }
        />
        <Route
          path="/stories"
          element={
            <MainLayout>
              <Stories />
            </MainLayout>
          }
        />
        <Route
          path="/reviews"
          element={
            <MainLayout>
              <ReviewsPage />
            </MainLayout>
          }
        />
        <Route
          path="/talent"
          element={
            <MainLayout>
              <TalentProfiles />
            </MainLayout>
          }
        />
      </Routes>
    </AuthProvider>
  );
}
