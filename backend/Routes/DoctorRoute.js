// const express =  require('express')
// const { auth, admin } = require('../middleware/auth')
// const doctorController = require('../controllers/doctorController')

// const router = express.Router()

// 
// router.post('/apply', auth, doctorController.applyDoctor)
// router.patch('/docStatus/:DoctorID', auth, admin, doctorController.docStatus)  

// router.put("/update/:DoctorID", auth, updateDoctor);

// router.delete('/delete/:ID', doctorController.deleteDoctor)

// router.get('/docApplyList',auth,admin,doctorController.docApplyList)

// router.get(
//   "/approvedDoctorList",
//   auth,
//   admin,
//   doctorController.approvedDoctorList
// );




// module.exports = router









const express = require('express')
const { auth, admin, doctor } = require('../Middleware/auth')
const doctorController = require('../Controllers/DoctorController')

const router = express.Router()

router.post('/apply', auth, doctorController.applyDoctor)
router.patch('/docStatus/:DoctorID', auth, admin, doctorController.docStatus)
router.put("/update/:DoctorID", auth, doctorController.updateDoctor)  // ✅ fixed
router.delete('/delete/:DoctorID', auth, admin, doctorController.deleteDoctor)



router.get('/docApplyList', auth, doctorController.docApplyList)
router.get('/approvedDoctorList', auth, admin, doctorController.approvedDoctorList)

module.exports = router