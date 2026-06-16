const pool = require('../config/database');

// Get all transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [transactions] = await connection.query(
      'SELECT * FROM transactions ORDER BY date DESC'
    );
    connection.release();
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create transaction
exports.createTransaction = async (req, res) => {
  try {
    const { member, type, amount, description, selectedGoal } = req.body;
    const connection = await pool.getConnection();
    const date = new Date().toISOString().split('T')[0];
    
    // Insert transaction
    await connection.query(
      'INSERT INTO transactions (member, type, amount, description, date, selectedGoal) VALUES (?, ?, ?, ?, ?, ?)',
      [member, type, amount, description, date, selectedGoal || null]
    );
    
    // Update member balance
    if (type === 'setoran') {
      await connection.query(
        'UPDATE members SET balance = balance + ? WHERE name = ?',
        [amount, member]
      );
    } else {
      await connection.query(
        'UPDATE members SET balance = balance - ? WHERE name = ?',
        [amount, member]
      );
    }
    
    connection.release();
    res.status(201).json({ message: 'Transaction created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    
    // Get transaction details
    const [transaction] = await connection.query(
      'SELECT * FROM transactions WHERE id = ?',
      [id]
    );
    
    if (transaction.length === 0) {
      connection.release();
      return res.status(404).json({ error: 'Transaction not found' });
    }
    
    const trans = transaction[0];
    
    // Revert member balance
    if (trans.type === 'setoran') {
      await connection.query(
        'UPDATE members SET balance = balance - ? WHERE name = ?',
        [trans.amount, trans.member]
      );
    } else {
      await connection.query(
        'UPDATE members SET balance = balance + ? WHERE name = ?',
        [trans.amount, trans.member]
      );
    }
    
    // Delete transaction
    await connection.query('DELETE FROM transactions WHERE id = ?', [id]);
    connection.release();
    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
