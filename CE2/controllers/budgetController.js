// controllers/budgetController.js
// Controllers handle the business logic for user budget settings.
// All operations here are protected by authMiddleware and scoped to req.user._id.

const User=require("../models/User")

// -------------------------------------------------------
// getBudget - handles GET /api/budget
// Returns the logged-in user's saved monthly budget in USD, or null if not set.
// -------------------------------------------------------
const getBudget=(req,res)=>{
    // authMiddleware already fetched the logged-in user from MongoDB and attached it
    // to req.user, so we can read monthlyBudget directly with no extra database call.
    // Existing users created before monthlyBudget existed return undefined, which ?? turns into null.
    const budget=req.user.monthlyBudget??null
    res.status(200).json({budget})
}

// -------------------------------------------------------
// setBudget - handles PUT /api/budget
// Expected req.body: { "budget": 1500.5 } (in USD)
// Saves the monthly budget on the logged-in user's document and returns it.
// -------------------------------------------------------
const setBudget=async(req,res,next)=>{
    try{
        // Convert with Number() again so this controller stays safe even if called directly.
        // We ALWAYS take the user ID from req.user._id (verified from the JWT) -
        // never read a user ID from req.body or req.params.
        const budget=Number(req.body.budget)

        // new:true returns the updated user after saving;
        // runValidators:true enforces the schema min:0 rule on updates as well.
        const updated_user=await User.findByIdAndUpdate(
            req.user._id,
            {monthlyBudget:budget},
            {new:true,runValidators:true}
        )

        res.status(200).json({
            message:"Budget saved successfully",
            budget:updated_user.monthlyBudget
        })
    }
    catch(error){
        // Forward any unexpected database or Mongoose validation error to errorHandler
        next(error)
    }
}

module.exports={getBudget,setBudget}
