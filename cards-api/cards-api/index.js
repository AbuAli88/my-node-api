const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

const usersRoutes = require("./routes/users.route");
const plansRoutes = require("./routes/plans.route");
const stockRoutes = require("./routes/stock.route");
const purchaseRoutes = require("./routes/purchase.route");

app.use("/api/users", usersRoutes);
app.use("/api/plans", plansRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/purchase", purchaseRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`✅ Server running on http://localhost:${port}`)
);