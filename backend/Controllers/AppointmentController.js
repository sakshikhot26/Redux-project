const Appointment = require("../models/AppointmentModel");

// Create Appointment
async function createAppointment(req, res) {
  try {
    const { dateTime, doctorId } = req.body;

    if (!dateTime || !doctorId) {
      return res
        .status(400)
        .send({ msg: "dateTime and doctorId are required", success: false });
    }

    const createdBy = req.user.id;
    const userID = req.user.id;

    // parse date
    const parsedDate = new Date(dateTime);
    if (isNaN(parsedDate)) {
      return res
        .status(400)
        .send({ msg: "Invalid date format", success: false });
    }

    const newAppointment = await Appointment.create({
      userID,
      doctorId,
      createdBy,
      dateTime: parsedDate,
    });

    return res
      .status(201)
      .send({
        msg: "Appointment created successfully",
        success: true,
        appointment: newAppointment,
      });
  } catch (error) {
    console.error("createAppointment error:", error);
    return res.status(500).send({ msg: "Server error", success: false });
  }
}

// Doctor updates appointment status
async function statusUpdateByDoctor(req, res) {
  try {
    const { ID } = req.params;

    if (!req.body.status) {
      return res
        .status(400)
        .send({ msg: "Status is required", success: false });
    }

    const updatedAppointment = await Appointment.findByIdAndUpdate(
      ID,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!updatedAppointment) {
      return res
        .status(404)
        .send({ msg: "Appointment not found", success: false });
    }

    return res
      .status(200)
      .send({
        msg: "Appointment status updated successfully",
        success: true,
        appointment: updatedAppointment,
      });
  } catch (error) {
    console.error("statusUpdateByDoctor error:", error);
    return res.status(500).send({ msg: "Server error", success: false });
  }
}

// Get appointments for logged‑in user
async function getAppointmentsByUser(req, res) {
  try {
    const uId = req.user.id;

    const appointments = await Appointment.find({ userID: uId });

    if (appointments.length === 0) {
      return res
        .status(200)
        .send({ msg: "No appointments found", success: true, appointments });
    }

    return res
      .status(200)
      .send({ msg: "Appointments fetched successfully", success: true, appointments });
  } catch (error) {
    console.error("getAppointmentsByUser error:", error);
    return res.status(500).send({ msg: "Server error", success: false });
  }
}

// Doctor views all appointments for themselves
// Doctor views all appointments for themselves
async function showAppointmentsOfDoctor(req, res) {
  try {
    const docId = req.user.id;

    const appointments = await Appointment.find({ doctorId: docId })
  .populate("userID", "name email")    // populate patient
  .populate("doctorId", "name email"); // populate doctor if needed

    if (appointments.length === 0) {
      return res
        .status(200)
        .send({ msg: "No appointments for this doctor", success: true, appointments });
    }

    return res
      .status(200)
      .send({ msg: "Doctor’s appointments fetched", success: true, appointments });
  } catch (error) {
    console.error("showAppointmentsOfDoctor error:", error);
    return res.status(500).send({ msg: "Server error", success: false });
  }
}


// Update appointment (only user who created it)
async function updateAppointment(req, res) {
  try {
    const { ID } = req.params;
    const { dateTime, doctorId } = req.body;

    if (!dateTime || !doctorId) {
      return res
        .status(400)
        .send({ msg: "dateTime and doctorId are required", success: false });
    }

    const appointment = await Appointment.findById(ID);

    if (!appointment) {
      return res
        .status(404)
        .send({ msg: "Appointment not found", success: false });
    }

    if (appointment.createdBy.toString() !== req.user.id) {
      return res
        .status(403)
        .send({ msg: "Unauthorized", success: false });
    }

    appointment.dateTime = new Date(dateTime);
    appointment.doctorId = doctorId;
    appointment.updatedBy = req.user.id;

    await appointment.save();

    return res
      .status(200)
      .send({ msg: "Appointment updated", success: true, appointment });
  } catch (error) {
    console.error("updateAppointment error:", error);
    return res.status(500).send({ msg: "Server error", success: false });
  }
}

// Get all appointments (admin)



// Delete appointment (only creator)
async function deleteAppointment(req, res) {
  try {
    const { ID } = req.params;

    const appointment = await Appointment.findById(ID);

    if (!appointment) {
      return res
        .status(404)
        .send({ msg: "Appointment not found", success: false });
    }

    if (appointment.createdBy.toString() !== req.user.id) {
      return res
        .status(403)
        .send({ msg: "Unauthorized", success: false });
    }

    await Appointment.findByIdAndDelete(ID);

    return res
      .status(200)
      .send({ msg: "Appointment deleted successfully", success: true });
  } catch (error) {
    console.error("deleteAppointment error:", error);
    return res.status(500).send({ msg: "Server error", success: false });
  }
}

// Get all appointments — only for admin
async function getAllAppointments(req, res) {
  try {
    const appointments = await Appointment.find()
      .populate("userID", "name email")
      .populate("doctorId", "name email");

    return res.status(200).send({
      msg: "All appointments fetched successfully",
      success: true,
      appointments,
    });
  } catch (error) {
    console.error("Error in getAllAppointments:", error);
    return res.status(500).json({ 
      msg: "Server error",
      error: error.message  // temporary for debugging
    });
  }
}




module.exports = {
  createAppointment,
  statusUpdateByDoctor,
  getAppointmentsByUser,
  showAppointmentsOfDoctor,
  updateAppointment,
  deleteAppointment,
  getAllAppointments
};
