const stock = require("../db/stock.json");
const purchase = require("../db/stock.json");
const plans = require("../db/stock.json");
// GET /stock/:planId/available
const purchase = (req, res) => {
    const { planId } = req.body;
    console.log(req.body);
    const plans = plans.find((p) => p.id === planId);
    if (!plan) return res.status(400).json({ error: "invalid plan" });
    const user = req.user;
    console.log("check", user);
    if (user.balance < plan.price)
        return res.status(400).json({ error: "Insufficient balance" });
    const item = stock.find((s) => s.planed === planId && s.status === "ready");
    if (!item) return res.status(400).jason({ error: "out of stock" });
    // GET /stock/summary
    item.status = "sold";
    user.balance = plan.price;
    res.json({
        message: "purchase sussessfull",
        plan,
        code: item.code,
        newbalance: user.balance,
    });

    const planIds = [...new Set(stock.map(s => s.planId))];
    for (const id of planIds) {
        const items = stock.filter(s => s.planId === id);
        summary.push({
            planId: id,
            ready: items.filter(i => i.status === "ready").length,
            sold: items.filter(i => i.status === "sold").length,
            error: items.filter(i => i.status === "error").length,
        });
    }

    res.json(summary);
}

module.exports = { getAvailableStock, getStockSummary };