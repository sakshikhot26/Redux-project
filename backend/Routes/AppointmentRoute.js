const express = require('express')
const appointmentController = require('../Controllers/AppointmentController')

const {auth, doctor, admin} = require('../Middleware/auth')

const router = express.Router()


router.post("/createAppoint", auth, appointmentController.createAppointment)

router.patch(
  "/statusUpdateByDoctor/:ID",
  auth,
  doctor,
  appointmentController.statusUpdateByDoctor
)

router.put("/appointments/:ID", auth, appointmentController.updateAppointment)

router.delete("/appointments/:ID", auth, appointmentController.deleteAppointment)

router.get("/getAppointmentsByUser", auth, appointmentController.getAppointmentsByUser)

router.get(
  "/showAppointmentsOfDoctor",
  auth,
  doctor,
  appointmentController.showAppointmentsOfDoctor
)

router.get(
  "/all",
  auth,
  admin,
  appointmentController.getAllAppointments
);




// router.get('/showAppointmentsOfDoctor', auth ,doctor, appointmentController.showAppointmentsOfDoctor) 



// get appontments by query 



module.exports = router