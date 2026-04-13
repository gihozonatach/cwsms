const db = require("../config/db");

const validateServicePackage = ({ PlateNumber, PackageNumber, ServiceDate }) => {
  if (!PlateNumber || !PackageNumber || !ServiceDate) return "PlateNumber, PackageNumber, and ServiceDate are required.";
  return null;
};

exports.getServicePackages = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT sp.RecordNumber, sp.PlateNumber, c.DriverName, sp.PackageNumber, p.PackageName, p.PackagePrice, sp.ServiceDate
       FROM ServicePackage sp
       JOIN Car c ON sp.PlateNumber = c.PlateNumber
       JOIN Package p ON sp.PackageNumber = p.PackageNumber
       ORDER BY sp.RecordNumber DESC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch service records.", error: error.message });
  }
};

exports.getServicePackageById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM ServicePackage WHERE RecordNumber = ?", [req.params.recordNumber]);
    if (!rows.length) return res.status(404).json({ message: "Service record not found." });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch service record.", error: error.message });
  }
};

exports.createServicePackage = async (req, res) => {
  const validationError = validateServicePackage(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  const { PlateNumber, PackageNumber, ServiceDate } = req.body;
  try {
    await db.query(
      "INSERT INTO ServicePackage (PlateNumber, PackageNumber, ServiceDate) VALUES (?, ?, ?)",
      [PlateNumber, PackageNumber, ServiceDate]
    );
    res.status(201).json({ message: "Service record created successfully." });
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({ message: "Invalid PlateNumber or PackageNumber." });
    }
    res.status(500).json({ message: "Failed to create service record.", error: error.message });
  }
};

exports.updateServicePackage = async (req, res) => {
  const validationError = validateServicePackage(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  const { PlateNumber, PackageNumber, ServiceDate } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE ServicePackage SET PlateNumber = ?, PackageNumber = ?, ServiceDate = ? WHERE RecordNumber = ?",
      [PlateNumber, PackageNumber, ServiceDate, req.params.recordNumber]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Service record not found." });
    res.json({ message: "Service record updated successfully." });
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({ message: "Invalid PlateNumber or PackageNumber." });
    }
    res.status(500).json({ message: "Failed to update service record.", error: error.message });
  }
};

exports.deleteServicePackage = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM ServicePackage WHERE RecordNumber = ?", [req.params.recordNumber]);
    if (!result.affectedRows) return res.status(404).json({ message: "Service record not found." });
    res.json({ message: "Service record deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete service record.", error: error.message });
  }
};
