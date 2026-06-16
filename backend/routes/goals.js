const express = require('express');
const router = express.Router();
const goalController = require('../controllers/goalController');

router.get('/', goalController.getAllGoals);
router.post('/', goalController.createGoal);
router.delete('/:id', goalController.deleteGoal);
router.patch('/:id/progress', goalController.updateGoalProgress);

module.exports = router;
