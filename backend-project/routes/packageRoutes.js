const express = require("express");
const controller = require("../controllers/packageController");

const router = express.Router();

router.get("/", controller.getPackages);
router.get("/:packageNumber", controller.getPackageById);
router.post("/", controller.createPackage);
router.put("/:packageNumber", controller.updatePackage);
router.delete("/:packageNumber", controller.deletePackage);

module.exports = router;
