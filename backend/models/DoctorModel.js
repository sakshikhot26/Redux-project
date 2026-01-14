// const mongoose = require("mongoose");

// const doctorSchema = new mongoose.Schema({
//   specialist: { type: String, required: true },
//   fees: { type: Number, required: true },
//   status: { type: String, default: "Pending" },
//   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
// }, { timestamps: true });

// module.exports = mongoose.model("Doctors", doctorSchema,"doctors");












const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  specialist: String,
  fees: Number,
  status: {
    type: String,
    default: "Pending",
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // 🔥 MOST IMPORTANT
    required: true,
  },

  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
}, { timestamps: true });

module.exports = mongoose.model("Doctor", doctorSchema);