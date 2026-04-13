import React, { useEffect, useState } from "react";
import api from "../services/api";
import DataTable from "../components/DataTable";

const initialForm = { PackageNumber: "", PackageName: "", PackageDescription: "", PackagePrice: "" };

function PackageManagementPage() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState("");

  const fetchPackages = async () => {
    const response = await api.get("/packages");
    setPackages(response.data);
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = { ...form, PackagePrice: Number(form.PackagePrice), PackageNumber: Number(form.PackageNumber) };
    if (editingId) {
      await api.put(`/packages/${editingId}`, payload);
    } else {
      await api.post("/packages", payload);
    }
    setForm(initialForm);
    setEditingId("");
    fetchPackages();
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditingId(item.PackageNumber);
  };

  const handleDelete = async (item) => {
    await api.delete(`/packages/${item.PackageNumber}`);
    fetchPackages();
  };

  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold text-gray-800">Package Management</h2>
      <form className="mb-6 grid gap-3 rounded bg-white p-4 shadow md:grid-cols-2" onSubmit={handleSubmit}>
        {Object.keys(initialForm).map((field) => (
          <input
            key={field}
            className="rounded border px-3 py-2"
            placeholder={field}
            value={form[field]}
            disabled={field === "PackageNumber" && Boolean(editingId)}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            required={field !== "PackageDescription"}
          />
        ))}
        <button className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800" type="submit">
          {editingId ? "Update Package" : "Add Package"}
        </button>
      </form>

      <DataTable
        columns={[
          { key: "PackageNumber", label: "Package Number" },
          { key: "PackageName", label: "Package Name" },
          { key: "PackageDescription", label: "Description" },
          { key: "PackagePrice", label: "Price (RWF)" }
        ]}
        rows={packages}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default PackageManagementPage;
