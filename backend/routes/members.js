const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

router.get('/', memberController.getAllMembers);
router.post('/', memberController.createMember);
router.delete('/:id', memberController.deleteMember);
router.patch('/:id/balance', memberController.updateBalance);

module.exports = router;
