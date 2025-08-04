const pool = require('../db/db');

class FaultController {
  // listing faults
  static async listFaults(req, res) {
    try {
      const [faults] = await pool.query('SELECT * FROM faults');
      res.render('admin-dashboard', { faults });  // Render faults in your EJS view
    } catch (error) {
      console.error(error);
      res.status(500).send('Database error while fetching faults');
    }
  }

  // adding a new fault
  static async addFault(req, res) {
    const { user_name, village, contact, description } = req.body;
    try {
      const [result] = await pool.query(
        'INSERT INTO faults (user_name, village, contact, description) VALUES (?, ?, ?, ?)',
        [user_name, village, contact, description]
      );
      res.render('report-success', { faultId: result.insertId });
    } catch (error) {
      console.error(error);
      res.status(500).send('Database error while adding fault');
    }
  }
}

module.exports = FaultController;
