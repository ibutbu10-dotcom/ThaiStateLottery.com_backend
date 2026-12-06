const mongoose = require("mongoose");

const portalSettingsSchema = new mongoose.Schema(
  {
    badgeNumber: {
      type: String,
      default: "746",
      trim: true,
    },
    title: {
      type: String,
      default: "Thai Lottery Code Number",
      trim: true,
    },
    drawDate: {
      type: String,
      default: "30..11..2026",
      trim: true,
    },
    scannerVideoUrl: {
      type: String,
      default: "",
      trim: true,
    },
    isScannerEnabled: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PortalSettings", portalSettingsSchema);
