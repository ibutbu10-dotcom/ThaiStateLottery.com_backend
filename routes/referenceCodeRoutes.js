const express = require("express");
const adminAuth = require("../middleware/adminAuth");
const {
  getReferenceCodes,
  createReferenceCode,
  deleteReferenceCode,
  verifyReferenceCode,
} = require("../controllers/referenceCodeController");

const router = express.Router();

router.get("/admin/reference-codes", adminAuth, getReferenceCodes);
router.post("/admin/reference-codes", adminAuth, createReferenceCode);
router.delete("/admin/reference-codes/:id", adminAuth, deleteReferenceCode);
router.post("/reference-codes/verify", verifyReferenceCode);

module.exports = router;
