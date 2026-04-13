import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import CarManagementPage from "./pages/CarManagementPage";
import PackageManagementPage from "./pages/PackageManagementPage";
import ServicePackagePage from "./pages/ServicePackagePage";
import PaymentPage from "./pages/PaymentPage";
import ReportsDashboardPage from "./pages/ReportsDashboardPage";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <NavBar />
      <main className="mx-auto max-w-7xl p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/cars" replace />} />
          <Route path="/cars" element={<CarManagementPage />} />
          <Route path="/packages" element={<PackageManagementPage />} />
          <Route path="/service-packages" element={<ServicePackagePage />} />
          <Route path="/payments" element={<PaymentPage />} />
          <Route path="/reports" element={<ReportsDashboardPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
