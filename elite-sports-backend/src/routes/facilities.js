const express = require('express');
const router = express.Router();
const { 
  getFacilities, 
  getFacility, 
  createFacility, 
  updateFacility,
  deleteFacility,
  getAvailableSlots
} = require('../controllers/facilityController');
const { protect, admin } = require('../middleware/auth');

router.get('/', getFacilities);
router.get('/:id', getFacility);
router.get('/:id/available-slots', getAvailableSlots);

// Routes admin
router.post('/', protect, admin, createFacility);
router.put('/:id', protect, admin, updateFacility);
router.delete('/:id', protect, admin, deleteFacility);

module.exports = router;