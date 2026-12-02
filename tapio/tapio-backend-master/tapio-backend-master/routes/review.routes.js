const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/review.controller");
const { auth} = require("../middleware/auth");

// Add review (auth required)
router.post("/add", auth, reviewController.addReview);

// Get reviews for a product
router.get("/product/:productId", reviewController.getProductReviews);

// Get all reviews by logged-in user
router.get("/me", auth, reviewController.getUserReviews);

module.exports = router;
