// routes/budgetRoutes.js
// Routes map incoming HTTP requests (method + URL path) to their respective controller functions.
// All budget endpoints are protected by authMiddleware.

const express=require("express")
const {authMiddleware}=require("../middleware/auth")
const {validateBudget}=require("../middleware/validate")
const {getBudget,setBudget}=require("../controllers/budgetController")

const router=express.Router()

// -------------------------------------------------------
// WHY router.use(authMiddleware)?
// Placing authMiddleware at the top of the router guarantees that every
// budget endpoint requires a valid JWT Bearer token before any controller runs.
// Without a valid token, authMiddleware returns 401 Unauthorized.
// -------------------------------------------------------
router.use(authMiddleware)

// GET /api/budget -> Fetch the logged-in user's monthly budget in USD (or null if unset)
router.get("/",getBudget)

// PUT /api/budget -> Validate and save the logged-in user's monthly budget in USD
router.put("/",validateBudget,setBudget)

module.exports=router
