import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import OwnersPage from "./features/owners/OwnersPage";
import EmployeesPage from "./features/employees/EmployeesPage";
import VehiclesPage from "./features/vehicles/VehiclesPage";
import PartsPage from "./features/parts/PartsPage";
import ServicesPage from "./features/services/ServicesPage";
import ServicePartsPage from "./features/serviceParts/ServicePartsPage";
import ServiceRequestsPage from "./features/serviceRequests/ServiceRequestsPage";
import Analytics from "./pages/Analytics";
import InvoicePage from "./pages/InvoicePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute requiredRole="Admin">
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/services/:serviceId/invoice"
          element={
            <ProtectedRoute requiredRole="Admin">
              <Layout>
                <InvoicePage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/owners"
          element={
            <ProtectedRoute>
              <Layout>
                <OwnersPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/employees"
          element={
            <ProtectedRoute requiredRole="Admin">
              <Layout>
                <EmployeesPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/vehicles"
          element={
            <ProtectedRoute>
              <Layout>
                <VehiclesPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/parts"
          element={
            <ProtectedRoute>
              <Layout>
                <PartsPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/services"
          element={
            <ProtectedRoute>
              <Layout>
                <ServicesPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/service-parts"
          element={
            <ProtectedRoute>
              <Layout>
                <ServicePartsPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/service-requests"
          element={
            <ProtectedRoute>
              <Layout>
                <ServiceRequestsPage />
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}