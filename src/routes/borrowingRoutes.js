const express = require('express');
const router = express.Router();
const borrowingController = require('../controllers/borrowingController');
const { validateBorrowing } = require('../middleware/validate');

router.post('/', validateBorrowing, borrowingController.createBorrowing);
router.get('/', borrowingController.getAllBorrowings);
router.get('/:id', borrowingController.getBorrowingById);
router.put('/:id', validateBorrowing, borrowingController.updateBorrowing);
router.delete('/:id', borrowingController.deleteBorrowing);

module.exports = router;