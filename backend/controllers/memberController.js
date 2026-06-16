const pool = require('../config/database');

// Get all members
exports.getAllMembers = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [members] = await connection.query('SELECT * FROM members ORDER BY id DESC');
    connection.release();
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create member
exports.createMember = async (req, res) => {
  try {
    const { name, email } = req.body;
    const connection = await pool.getConnection();
    const joinDate = new Date().toISOString().split('T')[0];
    
    await connection.query(
      'INSERT INTO members (name, email, balance, joinDate) VALUES (?, ?, ?, ?)',
      [name, email, 0, joinDate]
    );
    connection.release();
    res.status(201).json({ message: 'Member created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete member
exports.deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM members WHERE id = ?', [id]);
    connection.release();
    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update member balance
exports.updateBalance = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;
    const connection = await pool.getConnection();
    
    await connection.query(
      'UPDATE members SET balance = balance + ? WHERE id = ?',
      [amount, id]
    );
    connection.release();
    res.json({ message: 'Balance updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
