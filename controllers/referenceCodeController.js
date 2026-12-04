const ReferenceCode = require("../models/referenceCode");

exports.getReferenceCodes = async (req, res) => {
  try {
    const codes = await ReferenceCode.find().sort({ createdAt: -1 });
    res.json({ codes });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch codes" });
  }
};

exports.createReferenceCode = async (req, res) => {
  try {
    const code = typeof req.body.code === "string" ? req.body.code.trim() : "";
    if (!code) {
      return res.status(400).json({ message: "Reference code is required" });
    }

    const existing = await ReferenceCode.findOne({ code });
    if (existing) {
      return res.status(400).json({ message: "Reference code already exists" });
    }

    const created = await ReferenceCode.create({ code });
    res.status(201).json({
      message: "Reference code added",
      referenceCode: created,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to add code" });
  }
};

exports.deleteReferenceCode = async (req, res) => {
  try {
    const deleted = await ReferenceCode.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Reference code not found" });
    }
    res.json({ message: "Reference code deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to delete code" });
  }
};

exports.verifyReferenceCode = async (req, res) => {
  try {
    const code = typeof req.body.code === "string" ? req.body.code.trim() : "";
    if (!code) {
      return res
        .status(400)
        .json({ valid: false, message: "Reference code is required" });
    }

    const found = await ReferenceCode.findOne({ code });
    if (!found) {
      return res
        .status(404)
        .json({ valid: false, message: "Invalid reference code" });
    }

    res.json({ valid: true, code: found.code });
  } catch (error) {
    res
      .status(500)
      .json({ valid: false, message: error.message || "Verification failed" });
  }
};
