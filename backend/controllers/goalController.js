const pool = require('../config/database');

// Get all goals
exports.getAllGoals = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [goals] = await connection.query(
      'SELECT * FROM goals ORDER BY id DESC'
    );
    connection.release();
    res.json(goals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create goal
exports.createGoal = async (req, res) => {
  try {
    const { title, description, targetAmount, targetDate, assignedMember } = req.body;
    const connection = await pool.getConnection();
    const createdDate = new Date().toISOString().split('T')[0];
    
    await connection.query(
      'INSERT INTO goals (title, description, targetAmount, currentAmount, targetDate, assignedMember, createdDate) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, description, targetAmount, 0, targetDate, assignedMember || null, createdDate]
    );
    connection.release();
    res.status(201).json({ message: 'Goal created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete goal
exports.deleteGoal = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM goals WHERE id = ?', [id]);
    connection.release();
    res.json({ message: 'Goal deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update goal progress
exports.updateGoalProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    const connection = await pool.getConnection();
    
    await connection.query(
      'UPDATE goals SET currentAmount = currentAmount + ? WHERE id = ?',
      [amount, id]
    );
    connection.release();
    res.json({ message: 'Goal progress updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
