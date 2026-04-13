import React, { useEffect, useState } from "react";
import api from "../services/api";
import DataTable from "../components/DataTable";

const initialForm = { RecordNumber: "", AmountPaid: "", PaymentDate: "" };

function PaymentPage() {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState("");

  const fetchPayments = async () => {
    const response = await api.get("/payments");
    setPayments(response.data);
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = { ...form, RecordNumber: Number(form.RecordNumber), AmountPaid: Number(form.AmountPaid) };
    if (editingId) {
      await api.put(`/payments/${editingId}`, payload);
    } else {
      await api.post("/payments", payload);
    }
    setForm(initialForm);
    setEditingId("");
    fetchPayments();
  };

  const handleEdit = (item) => {
    setForm({
      RecordNumber: item.RecordNumber,
      AmountPaid: item.AmountPaid,
      PaymentDate: String(item.PaymentDate).slice(0, 10)
    });
    setEditingId(item.PaymentNumber);
  };

  const handleDelete = async (item) => {
    await api.delete(`/payments/${item.PaymentNumber}`);
    fetchPayments();
  };

  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold text-gray-800">Payment</h2>
      <form className="mb-6 grid gap-3 rounded bg-white p-4 shadow md:grid-cols-3" onSubmit={handleSubmit}>
        <input
          className="rounded border px-3 py-2"
          placeholder="RecordNumber"
          value={form.RecordNumber}
          onChange={(e) => setForm({ ...form, RecordNumber: e.target.value })}
          required
        />
        <input
          className="rounded border px-3 py-2"
          placeholder="AmountPaid"
          value={form.AmountPaid}
          onChange={(e) => setForm({ ...form, AmountPaid: e.target.value })}
          required
        />
        <input
          className="rounded border px-3 py-2"
          type="date"
          value={form.PaymentDate}
          onChange={(e) => setForm({ ...form, PaymentDate: e.target.value })}
          required
        />
        <button className="rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800" type="submit">
          {editingId ? "Update Payment" : "Add Payment"}
        </button>
      </form>

      <DataTable
        columns={[
          { key: "PaymentNumber", label: "Payment #" },
          { key: "RecordNumber", label: "Record #" },
          { key: "PlateNumber", label: "Plate Number" },
          { key: "PackageName", label: "Package Name" },
          { key: "AmountPaid", label: "Amount Paid (RWF)" },
          { key: "PaymentDate", label: "Payment Date" }
        ]}
        rows={payments}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default PaymentPage;
