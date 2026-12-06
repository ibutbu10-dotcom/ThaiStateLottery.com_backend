const PortalSettings = require("../models/portalSettings");
const {
  uploadVideoToCloudinary,
  deleteVideoFromCloudinary,
} = require("../middleware/upload");

const DEFAULT_SETTINGS = {
  badgeNumber: "746",
  title: "Thai Lottery Code Number",
  drawDate: "30..11..2026",
  scannerVideoUrl: "",
  isScannerEnabled: true,
};

exports.getPortalSettings = async (req, res) => {
  try {
    let settings = await PortalSettings.findOne();
    if (!settings) {
      settings = await PortalSettings.create(DEFAULT_SETTINGS);
    }
    res.json({ settings });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Failed to fetch portal settings" });
  }
};

exports.updatePortalSettings = async (req, res) => {
  try {
    const badgeNumber =
      typeof req.body.badgeNumber === "string"
        ? req.body.badgeNumber.trim()
        : "";
    const title =
      typeof req.body.title === "string" ? req.body.title.trim() : "";
    const drawDate =
      typeof req.body.drawDate === "string" ? req.body.drawDate.trim() : "";

    if (!badgeNumber || !title || !drawDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const settings = await PortalSettings.findOneAndUpdate(
      {},
      { badgeNumber, title, drawDate },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.json({
      message: "Portal settings updated",
      settings,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Failed to update portal settings" });
  }
};

exports.uploadScannerVideo = async (req, res) => {
  try {
    let settings = await PortalSettings.findOne();
    if (!settings) {
      settings = await PortalSettings.create(DEFAULT_SETTINGS);
    }

    let nextVideoUrl = "";

    if (req.file) {
      if (settings.scannerVideoUrl) {
        await deleteVideoFromCloudinary(settings.scannerVideoUrl);
      }
      nextVideoUrl = await uploadVideoToCloudinary(req.file.buffer);
    } else if (
      typeof req.body.videoUrl === "string" &&
      req.body.videoUrl.trim()
    ) {
      const trimmedUrl = req.body.videoUrl.trim();
      if (
        settings.scannerVideoUrl &&
        settings.scannerVideoUrl !== trimmedUrl
      ) {
        await deleteVideoFromCloudinary(settings.scannerVideoUrl);
      }
      nextVideoUrl = trimmedUrl;
    } else {
      return res
        .status(400)
        .json({ message: "Please select a video file or provide a video URL" });
    }

    settings.scannerVideoUrl = nextVideoUrl;
    await settings.save();

    res.json({
      message: "Scanner video updated",
      settings,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Failed to upload scanner video" });
  }
};

exports.deleteScannerVideo = async (req, res) => {
  try {
    let settings = await PortalSettings.findOne();
    if (!settings) {
      return res.status(404).json({ message: "Portal settings not found" });
    }

    if (settings.scannerVideoUrl) {
      await deleteVideoFromCloudinary(settings.scannerVideoUrl);
      settings.scannerVideoUrl = "";
      await settings.save();
    }

    res.json({
      message: "Scanner video removed",
      settings,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Failed to remove scanner video" });
  }
};

exports.toggleScannerStatus = async (req, res) => {
  try {
    let settings = await PortalSettings.findOne();
    if (!settings) {
      settings = await PortalSettings.create(DEFAULT_SETTINGS);
    }

    const nextState =
      typeof req.body.isScannerEnabled === "boolean"
        ? req.body.isScannerEnabled
        : !settings.isScannerEnabled;

    settings.isScannerEnabled = nextState;
    await settings.save();

    res.json({
      message: nextState ? "Scanner turned ON" : "Scanner turned OFF",
      settings,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Failed to update scanner status" });
  }
};
