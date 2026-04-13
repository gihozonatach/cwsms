const db = require("../config/db");

const validatePayment = ({ RecordNumber, AmountPaid, PaymentDate }) => {
  if (!RecordNumber || AmountPaid === undefined || !PaymentDate) return "RecordNumber, AmountPaid, and PaymentDate are required.";
  if (Number(AmountPaid) < 0) return "AmountPaid cannot be negative.";
  return null;
};

exports.getPayments = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT p.PaymentNumber, p.RecordNumber, sp.PlateNumber, pkg.PackageName, p.AmountPaid, p.PaymentDate
       FROM Payment p
       JOIN ServicePackage sp ON p.RecordNumber = sp.RecordNumber
       JOIN Package pkg ON sp.PackageNumber = pkg.PackageNumber
       ORDER BY p.PaymentNumber DESC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch payments.", error: error.message });
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Payment WHERE PaymentNumber = ?", [req.params.paymentNumber]);
    if (!rows.length) return res.status(404).json({ message: "Payment not found." });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch payment.", error: error.message });
  }
};

exports.createPayment = async (req, res) => {
  const validationError = validatePayment(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  const { RecordNumber, AmountPaid, PaymentDate } = req.body;
  try {
    await db.query("INSERT INTO Payment (RecordNumber, AmountPaid, PaymentDate) VALUES (?, ?, ?)", [
      RecordNumber,
      AmountPaid,
      PaymentDate
    ]);
    res.status(201).json({ message: "Payment created successfully." });
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({ message: "Invalid RecordNumber." });
    }
    res.status(500).json({ message: "Failed to create payment.", error: error.message });
  }
};

exports.updatePayment = async (req, res) => {
  const validationError = validatePayment(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  const { RecordNumber, AmountPaid, PaymentDate } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE Payment SET RecordNumber = ?, AmountPaid = ?, PaymentDate = ? WHERE PaymentNumber = ?",
      [RecordNumber, AmountPaid, PaymentDate, req.params.paymentNumber]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Payment not found." });
    res.json({ message: "Payment updated successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to update payment.", error: error.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM Payment WHERE PaymentNumber = ?", [req.params.paymentNumber]);
    if (!result.affectedRows) return res.status(404).json({ message: "Payment not found." });
    res.json({ message: "Payment deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete payment.", error: error.message });
  }
};
