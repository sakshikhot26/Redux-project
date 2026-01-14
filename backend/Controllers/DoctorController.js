const mongoose = require("mongoose");
const Doctor = require("../models/DoctorModel");
const User = require("../models/Usermodel");

const applyDoctor = async (req, res) => {
  try {
    // 🔐 Auth check
    if (!req.user || !req.user.id) {
      return res.status(401).send({
        success: false,
        msg: "Unauthorized user",
      });
    }

    const { specialist, fees } = req.body;
    if (!specialist || !fees) {
      return res.status(400).send({
        success: false,
        msg: "Specialist and fees are required",
      });
    }

    const createdBy = req.user.id;

    // 🔹 Ensure valid ObjectId
    let creatorId;
    try {
      creatorId = new mongoose.Types.ObjectId(createdBy);
    } catch (err) {
      console.error("Invalid user ID:", createdBy);
      return res.status(400).send({
        success: false,
        msg: "Invalid user ID",
      });
    }

    // 🔹 Check if doctor already exists for this specialist (any status)
    let doctor = await Doctor.findOne({
      createdBy: creatorId,
      specialist: { $regex: `^${specialist.trim()}$`, $options: "i" },
    });

    if (doctor) {
      // ✅ Update existing doctor application
      doctor.fees = fees;
      doctor.status = "Pending"; // nayi apply always Pending
      doctor.updatedBy = creatorId;
      await doctor.save();

      return res.status(200).send({
        success: true,
        msg: "Doctor application updated successfully",
        doctor,
      });
    }

    // 🔹 No existing doctor → create new
    doctor = await Doctor.create({
      specialist: specialist.trim().toLowerCase(),
      fees,
      createdBy: creatorId,
      updatedBy: creatorId,
      status: "Pending",
    });

    return res.status(201).send({
      success: true,
      msg: "Doctor applied successfully",
      doctor,
    });

  } catch (error) {
    console.error("❌ APPLY DOCTOR ERROR =>", error);
    return res.status(500).send({
      success: false,
      msg: "Server Error",
      error: error.message,
    });
  }
};


// Admin updates status
const docStatus = async (req, res) => {
  try {
    const adminId = req.user.id;
    const doctorId = req.params.DoctorID;
    const { status } = req.body;

    // check valid status
    if (!["Accepted", "Rejected", "Pending"].includes(status)) {
      return res.status(400).send({ msg: "Invalid status value", success: false });
    }

    const getDoctor = await Doctor.findById(doctorId);
    console.log(getDoctor)

    if (!getDoctor) {
      return res.status(404).send({ msg: "Doctor not found", success: false });
    }

    // Update doctor status
    getDoctor.status = status;
    getDoctor.updatedBy = adminId;
    await getDoctor.save();

    // If accepted, update the user role
    if (status === "Accepted") {
      await User.findByIdAndUpdate(getDoctor.createdBy, {
        role: "Doctor",
      });

      return res.status(200).send({
        msg: "Doctor status updated to Accepted",
        success: true,
      });
    }

    return res.status(200).send({
      msg: `Doctor status updated to ${status}`,
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ msg: "Server Error", success: false });
  }
};

// Get single doctor info
const getDoctorInfo = async (req, res) => {
  try {
    const doctorId = req.params.DoctorID;

    const doctor = await Doctor.findById(doctorId)
      .populate("createdBy", "name email"); // ✅ populate added

    if (!doctor) {
      return res.status(404).send({ msg: "Doctor not found", success: false });
    }

    return res.status(200).send({
      msg: "Doctor info fetched successfully",
      success: true,
      doctor,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ msg: "Server Error", success: false });
  }
};


// Update doctor (only own profile or admin)
const updateDoctor = async (req, res) => {
  try {
    const doctorId = req.params.DoctorID;

    const updates = req.body;
    updates.updatedBy = req.user.id;

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      doctorId,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedDoctor) {
      return res.status(404).send({ msg: "Doctor not found", success: false });
    }

    return res.status(200).send({
      msg: "Doctor updated successfully",
      success: true,
      updatedDoctor,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ msg: "Server Error", success: false });
  }
};

// Delete doctor
const deleteDoctor = async (req, res) => {
  try {
    const doctorId = req.params.DoctorID;

    const deleted = await Doctor.findByIdAndDelete(doctorId);
    if (!deleted) {
      return res.status(404).send({ msg: "Doctor not found", success: false });
    }

    return res.status(200).send({
      msg: "Doctor deleted successfully",
      success: true,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ msg: "Server Error", success: false });
  }
};



async function docApplyList(req, res) {
  try {
    console.log("docApplyList called | user:", req.user);

    const doctorApplyList = await Doctor.find({ status: "Pending" })
      .populate("createdBy", "name email");

    console.log("Fetched doctors (pending):", doctorApplyList);

    return res.status(200).json({ success: true, doc: doctorApplyList });
  } catch (error) {
    console.error("❌ DOC APPLY LIST ERROR =>", error);
    return res.status(500).json({
      success: false,
      msg: "Server Error",
      error: error.message,   // ← yeh add karo
      stack: error.stack,     // ← yeh bhi add karo (optional)
    });
  }
}

const approvedDoctorList = async (req, res) => {
  try {
    const doctors = await Doctor.find({ status: "Accepted" })
      .populate("createdBy", "name email"); // ✅ populate added

    res.status(200).send({
      success: true,
      doc: doctors,
    });
  } catch (error) {
    console.error("APPROVED LIST ERROR =>", error);
    res.status(500).send({ msg: "Server Error", success: false });
  }
};

module.exports = {
  applyDoctor,
  docStatus,
  getDoctorInfo,
  updateDoctor,
  deleteDoctor,
  docApplyList,
  approvedDoctorList
};