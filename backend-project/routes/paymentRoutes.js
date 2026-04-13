const express = require("express");
const controller = require("../controllers/paymentController");

const router = express.Router();

router.get("/", controller.getPayments);
router.get("/:paymentNumber", controller.getPaymentById);
router.post("/", controller.createPayment);
router.put("/:paymentNumber", controller.updatePayment);
router.delete("/:paymentNumber", controller.deletePayment);

module.exports = router;
