import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layouts/MainLayout";
import Profile from "../pages/Profile/Profile";
import Home from "../pages/Home/Home";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import Contacts from "../pages/Contacts/Contacts";
import JourneyHistory from "../pages/JourneyHistory/JourneyHistory";
import Notifications from "../pages/Notifications/Notifications";
import GuardianAlerts from "../pages/GuardianAlerts/GuardianAlerts";
import Incidents from "../pages/Incidents/Incidents";
import VerifyMobile from "../pages/VerifyMobile/VerifyMobile";
function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />

          <Route path="/register" element={<Register />} />
          <Route
            path="/verify-mobile"
            element={<VerifyMobile />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contacts"
            element={
              <ProtectedRoute>
                <Contacts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/journeys"
            element={
              <ProtectedRoute>
                <JourneyHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/guardian-alerts"
            element={
              <ProtectedRoute>
                <GuardianAlerts />
              </ProtectedRoute>
            }
          />
          <Route
            path="/incidents"
            element={
              <ProtectedRoute>
                <Incidents />
              </ProtectedRoute>
            }
          />

        </Routes>

      </MainLayout>
    </BrowserRouter>
  );
}

export default AppRoutes;