import React, { useEffect, useState } from "react";
import api from "../services/api";
import DataTable from "../components/DataTable";

const initialForm = { PlateNumber: "", CarType: "", CarSize: "", DriverName: "", PhoneNumber: "" };

function CarManagementPage() {
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingPlate, setEditingPlate] = useState("");

  const fetchCars = async () => {
    const response = await api.get("/cars");
    setCars(response.data);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (editingPlate) {
      await api.put(`/cars/${editingPlate}`, form);
    } else {
      await api.post("/cars", form);
    }
    setForm(initialForm);
    setEditingPlate("");
    fetchCars();
  };

  const handleEdit = (car) => {
    setForm(car);
    setEditingPlate(car.PlateNumber);
  };

  const handleDelete = async (car) => {
    await api.delete(`/cars/${car.PlateNumber}`);
    fetchCars();
  };

  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold text-gray-800">Car Management</h2>
      <form className="mb-6 grid gap-3 rounded bg-white p-4 shadow md:grid-cols-3" onSubmit={handleSubmit}>
        {Object.keys(initialForm).map((field) => (
          <input
            key={field}
            className="rounded border px-3 py-2"
            placeholder={field}
            value={form[field]}
            disabled={field === "PlateNumber" && Boolean(editingPlate)}
            onChange={(e) => setForm({ ...form, [field]: e.target.value })}
            required
          />
        ))}
        <button className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800" type="submit">
          {editingPlate ? "Update Car" : "Add Car"}
        </button>
      </form>

      <DataTable
        columns={[
          { key: "PlateNumber", label: "Plate Number" },
          { key: "CarType", label: "Car Type" },
          { key: "CarSize", label: "Car Size" },
          { key: "DriverName", label: "Driver Name" },
          { key: "PhoneNumber", label: "Phone Number" }
        ]}
        rows={cars}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default CarManagementPage;
