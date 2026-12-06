const express = require("express");
const adminAuth = require("../middleware/adminAuth");
const { uploadVideo } = require("../middleware/upload");
const {
  getPortalSettings,
  updatePortalSettings,
  uploadScannerVideo,
  deleteScannerVideo,
  toggleScannerStatus,
} = require("../controllers/portalSettingsController");

const router = express.Router();

const handleVideoUpload = (req, res, next) => {
  uploadVideo.single("video")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || "Invalid video" });
    }
    next();
  });
};

router.get("/portal-settings", getPortalSettings);
router.put("/admin/portal-settings", adminAuth, updatePortalSettings);
router.post(
  "/admin/scanner-video",
  adminAuth,
  handleVideoUpload,
  uploadScannerVideo
);
router.delete("/admin/scanner-video", adminAuth, deleteScannerVideo);
router.patch("/admin/scanner-status", adminAuth, toggleScannerStatus);

module.exports = router;
