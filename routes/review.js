const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsyncs.js");
const {validateReview, isLoggedIn, isreviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/review.js");




//Reviews 
// post review Route

router.post("/", isLoggedIn , validateReview , wrapAsync (reviewController.createReview));


//// DELETE Review route

router.delete("/:reviewId" ,isLoggedIn , isreviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;