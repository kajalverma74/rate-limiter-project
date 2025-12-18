const express = require("express");
const router = express.Router();
const dataController = require("../controllers/data.controller");
const rateLimiter = require("../middleware/rateLimiter");

// GET request
router.get("/data", rateLimiter, dataController.getData);

// POST request
router.post("/data", rateLimiter, dataController.postData);

module.exports = router;
