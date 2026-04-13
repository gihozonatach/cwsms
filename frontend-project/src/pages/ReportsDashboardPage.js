import React, { useEffect, useState } from "react";
import api from "../services/api";

function ReportsDashboardPage() {
  const [report, setReport] = useState({ totalPayments: 0, servicesPerDay: [], mostPopularPackage: null });

  const fetchReport = async () => {
    const response = await api.get("/reports/dashboard");
    setReport(response.data);
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold text-gray-800">Reports Dashboard</h2>

      <div className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="rounded bg-white p-4 shadow">
          <h3 className="text-sm text-gray-500">Total Payments</h3>
          <p className="mt-2 text-3xl font-bold text-green-600">{report.totalPayments.toLocaleString()} RWF</p>
        </div>
        <div className="rounded bg-white p-4 shadow">
          <h3 className="text-sm text-gray-500">Most Popular Package</h3>
          <p className="mt-2 text-xl font-semibold text-blue-700">
            {report.mostPopularPackage
              ? `${report.mostPopularPackage.PackageName} (${report.mostPopularPackage.UsageCount} uses)`
              : "No data"}
          </p>
        </div>
      </div>

      <div className="rounded bg-white p-4 shadow">
        <h3 className="mb-3 text-lg font-semibold text-gray-800">Services Per Day</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-4 py-2 text-left">Service Date</th>
                <th className="border px-4 py-2 text-left">Number of Services</th>
              </tr>
            </thead>
            <tbody>
              {!report.servicesPerDay.length && (
                <tr>
                  <td className="border px-4 py-2" colSpan={2}>
                    No services recorded.
                  </td>
                </tr>
              )}
              {report.servicesPerDay.map((item) => (
                <tr key={item.ServiceDate}>
                  <td className="border px-4 py-2">{String(item.ServiceDate).slice(0, 10)}</td>
                  <td className="border px-4 py-2">{item.ServiceCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ReportsDashboardPage;
