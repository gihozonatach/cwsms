import React, { useEffect, useState } from "react";
import api from "../services/api";
import DataTable from "../components/DataTable";

const initialForm = { PlateNumber: "", PackageNumber: "", ServiceDate: "" };

function ServicePackagePage() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState("");

  const fetchRecords = async () => {
    const response = await api.get("/service-packages");
    setRecords(response.data);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = { ...form, PackageNumber: Number(form.PackageNumber) };
    if (editingId) {
      await api.put(`/service-packages/${editingId}`, payload);
    } else {
      await api.post("/service-packages", payload);
    }
    setForm(initialForm);
    setEditingId("");
    fetchRecords();
  };

  const handleEdit = (item) => {
    setForm({
      PlateNumber: item.PlateNumber,
      PackageNumber: item.PackageNumber,
      ServiceDate: String(item.ServiceDate).slice(0, 10)
    });
    setEditingId(item.RecordNumber);
  };

  const handleDelete = async (item) => {
    await api.delete(`/service-packages/${item.RecordNumber}`);
    fetchRecords();
  };

  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold text-gray-800">Service Package</h2>
      <form className="mb-6 grid gap-3 rounded bg-white p-4 shadow md:grid-cols-3" onSubmit={handleSubmit}>
        <input
          className="rounded border px-3 py-2"
          placeholder="PlateNumber"
          value={form.PlateNumber}
          onChange={(e) => setForm({ ...form, PlateNumber: e.target.value })}
          required
        />
        <input
          className="rounded border px-3 py-2"
          placeholder="PackageNumber"
          value={form.PackageNumber}
          onChange={(e) => setForm({ ...form, PackageNumber: e.target.value })}
          required
        />
        <input
          className="rounded border px-3 py-2"
          type="date"
          value={form.ServiceDate}
          onChange={(e) => setForm({ ...form, ServiceDate: e.target.value })}
          required
        />
        <button className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800" type="submit">
          {editingId ? "Update Service" : "Add Service"}
        </button>
      </form>

      <DataTable
        columns={[
          { key: "RecordNumber", label: "Record #" },
          { key: "PlateNumber", label: "Plate Number" },
          { key: "DriverName", label: "Driver Name" },
          { key: "PackageName", label: "Package Name" },
          { key: "PackagePrice", label: "Price (RWF)" },
          { key: "ServiceDate", label: "Service Date" }
        ]}
        rows={records}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default ServicePackagePage;
