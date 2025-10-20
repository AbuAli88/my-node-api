

const plans = require("../db/plans.json");

// GET /plans
const getAllPosts = (userId) => {
  return posts.filter((el) => el.userId === userId);
};

const getPostById = (id) => {
   return posts.find((post) => post.id === id);
};


// GET /plans/search?q=term
function searchPlans(req, res) {
  const q = (req.query.q || "").toLowerCase();
  const result = plans.filter(
    p =>
      p.title.toLowerCase().includes(q) ||
      p.provider.toLowerCase().includes(q)
  );
  res.json(result);
}

module.exports = {
     getAllPlans, getPlanById, searchPlans };
