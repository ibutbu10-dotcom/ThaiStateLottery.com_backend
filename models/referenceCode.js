const mongoose = require("mongoose");

const referenceCodeSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ReferenceCode", referenceCodeSchema);
