const express = require("express");
const controller = require("../controllers/carController");

const router = express.Router();

router.get("/", controller.getCars);
router.get("/:plateNumber", controller.getCarByPlate);
router.post("/", controller.createCar);
router.put("/:plateNumber", controller.updateCar);
router.delete("/:plateNumber", controller.deleteCar);

module.exports = router;
