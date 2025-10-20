const users = require("../db/users.json");
const plans = require("../db/plans.json");
const stock = require("../db/stock.json");
const fs = require("fs");
const path = require("path");

// POST /purchase
function purchase(req, res) {
  const { planId } = req.body;
  const userId = req.user.id;

  const user = users.find(u => u.id === userId);
  const plan = plans.find(p => p.id === planId);

  if (!plan) return res.status(404).json({ message: "Plan not found" });
  if (user.balance < plan.price)
    return res.status(400).json({ message: "Insufficient balance" });

  const availableItem = stock.find(
    s => s.planId === planId && s.status === "ready"
  );

  if (!availableItem)
    return res.status(400).json({ message: "Out of stock" });

  // Mark sold
  availableItem.status = "sold";

  // Deduct balance
  user.balance -= plan.price;

  // Save updated data (for simplicity)
  fs.writeFileSync(
    path.join(__dirname, "../db/stock.json"),
    JSON.stringify(stock, null, 2)
  );
  fs.writeFileSync(
    path.join(__dirname, "../db/users.json"),
    JSON.stringify(users, null, 2)
  );

  res.json({
    plan: { id: plan.id, title: plan.title, price: plan.price },
    code: availableItem.code,
  });
}

module.exports = { purchase };