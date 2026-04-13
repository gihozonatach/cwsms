const db = require("../config/db");

exports.getDashboardReport = async (req, res) => {
  try {
    const [[totalPaymentsResult]] = await db.query("SELECT COALESCE(SUM(AmountPaid), 0) AS TotalPayments FROM Payment");
    const [servicesPerDay] = await db.query(
      `SELECT ServiceDate, COUNT(*) AS ServiceCount
       FROM ServicePackage
       GROUP BY ServiceDate
       ORDER BY ServiceDate DESC`
    );
    const [popularPackage] = await db.query(
      `SELECT p.PackageNumber, p.PackageName, COUNT(*) AS UsageCount
       FROM ServicePackage sp
       JOIN Package p ON sp.PackageNumber = p.PackageNumber
       GROUP BY p.PackageNumber, p.PackageName
       ORDER BY UsageCount DESC
       LIMIT 1`
    );

    res.json({
      totalPayments: Number(totalPaymentsResult.TotalPayments),
      servicesPerDay,
      mostPopularPackage: popularPackage[0] || null
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load dashboard report.", error: error.message });
  }
};
