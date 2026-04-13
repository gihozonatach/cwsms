const express = require("express");
const controller = require("../controllers/servicePackageController");

const router = express.Router();

router.get("/", controller.getServicePackages);
router.get("/:recordNumber", controller.getServicePackageById);
router.post("/", controller.createServicePackage);
router.put("/:recordNumber", controller.updateServicePackage);
router.delete("/:recordNumber", controller.deleteServicePackage);

module.exports = router;
