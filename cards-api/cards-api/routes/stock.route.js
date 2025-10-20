const express = require("express");
const router = express.Router();
const stockController = require("../controllers/stock.controller");
const auth = require("../middleware/auth");

// ✅ 6) GET /stock/:planId/available
// يرجع العناصر المتوفرة (status = 'ready') لخطة معينة
router.get("/:planId/available", (req, res) => {
  const planId = parseInt(req.params.planId);
  const available = stockController.getAvailableStock(planId);
  res.json(available);
});

// ✅ 8) GET /stock/summary
// يرجع ملخص حسب كل planId: { planId, ready, sold, error }
router.get("/summary", (req, res) => {
  const summary = stockController.getStockSummary();
  res.json(summary);
});

module.exports = router;