const express = require("express");

const {
  getProfile,
  createProfile,
  getProjects,
  createProject,
} = require("../controllers/portfolioController");

const {
  submitContactForm,
} = require("../controllers/contactController");

const router = express.Router();

// Profile
router.get("/profile", getProfile);
router.post("/profile", createProfile);

// Projects
router.get("/projects", getProjects);
router.post("/projects", createProject);

// Contact
router.post("/contact", submitContactForm);

module.exports = router;