const db = require("../config/db");

const validateCar = ({ PlateNumber, CarType, CarSize, DriverName, PhoneNumber }, isUpdate = false) => {
  if (!isUpdate && !PlateNumber) return "PlateNumber is required.";
  if (!CarType || !CarSize || !DriverName || !PhoneNumber) return "All fields are required.";
  return null;
};

exports.getCars = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Car ORDER BY PlateNumber");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch cars.", error: error.message });
  }
};

exports.getCarByPlate = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Car WHERE PlateNumber = ?", [req.params.plateNumber]);
    if (!rows.length) return res.status(404).json({ message: "Car not found." });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch car.", error: error.message });
  }
};

exports.createCar = async (req, res) => {
  const validationError = validateCar(req.body);
  if (validationError) return res.status(400).json({ message: validationError });

  const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;
  try {
    await db.query(
      "INSERT INTO Car (PlateNumber, CarType, CarSize, DriverName, PhoneNumber) VALUES (?, ?, ?, ?, ?)",
      [PlateNumber, CarType, CarSize, DriverName, PhoneNumber]
    );
    res.status(201).json({ message: "Car created successfully." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Plate number already exists." });
    }
    res.status(500).json({ message: "Failed to create car.", error: error.message });
  }
};

exports.updateCar = async (req, res) => {
  const validationError = validateCar(req.body, true);
  if (validationError) return res.status(400).json({ message: validationError });

  const { CarType, CarSize, DriverName, PhoneNumber } = req.body;
  try {
    const [result] = await db.query(
      "UPDATE Car SET CarType = ?, CarSize = ?, DriverName = ?, PhoneNumber = ? WHERE PlateNumber = ?",
      [CarType, CarSize, DriverName, PhoneNumber, req.params.plateNumber]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Car not found." });
    res.json({ message: "Car updated successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to update car.", error: error.message });
  }
};

exports.deleteCar = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM Car WHERE PlateNumber = ?", [req.params.plateNumber]);
    if (!result.affectedRows) return res.status(404).json({ message: "Car not found." });
    res.json({ message: "Car deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete car.", error: error.message });
  }
};
