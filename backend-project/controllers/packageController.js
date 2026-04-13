const db = require("../config/db");

const validatePackage = ({ PackageNumber, PackageName, PackagePrice }, isUpdate = false) => {
  if (!isUpdate && (PackageNumber === undefined || PackageNumber === null)) {
    return "PackageNumber is required.";
  }
  if (!PackageName || PackagePrice === undefined || Number(PackagePrice) < 0) {
    return "Valid PackageName and PackagePrice are required.";
  }
  return null;
};

exports.getPackages = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Package ORDER BY PackageNumber");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch packages.", error: error.message });
  }
};

exports.getPackageById = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Package WHERE PackageNumber = ?", [req.params.packageNumber]);
    if (!rows.length) return res.status(404).json({ message: "Package not found." });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch package.", error: error.message });
  }
};

exports.createPackage = async (req, res) => {
  const validationError = validatePackage(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  const { PackageNumber, PackageName, PackageDescription, PackagePrice } = req.body;
  try {
    await db.query(
      "INSERT INTO Package (PackageNumber, PackageName, PackageDescription, PackagePrice) VALUES (?, ?, ?, ?)",
      [PackageNumber, PackageName, PackageDescription || "", PackagePrice]
    );
    res.status(201).json({ message: "Package created successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Package number or name already exists." });
    }
    res.status(500).json({ message: "Failed to create package.", error: error.message });
  }
};

exports.updatePackage = async (req, res) => {
  const validationError = validatePackage(req.body, true);
  if (validationError) return res.status(400).json({ message: validationError });

  const { PackageName, PackageDescription, PackagePrice } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE Package SET PackageName = ?, PackageDescription = ?, PackagePrice = ? WHERE PackageNumber = ?",
      [PackageName, PackageDescription || "", PackagePrice, req.params.packageNumber]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Package not found." });
    res.json({ message: "Package updated successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to update package.", error: error.message });
  }
};

exports.deletePackage = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM Package WHERE PackageNumber = ?", [req.params.packageNumber]);
    if (!result.affectedRows) return res.status(404).json({ message: "Package not found." });
    res.json({ message: "Package deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete package.", error: error.message });
  }
};
