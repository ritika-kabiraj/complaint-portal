const pool = require('../db/db');

class FrontController {
  // render home 
  static home(req, res) {
    res.render('home');
  }

  // render fault form
  static reportFault(req, res) {
    res.render('report-fault');
  }

  // submits fault report
  static async submitFault(req, res) {
    try {
      const { userName, village, contact, description } = req.body;
      const userId = req.session.userId; // the logged-in user's ID
     const [result] = await pool.query(
  'INSERT INTO faults (user_name, village, contact, description, lodged_by_user_id) VALUES (?, ?, ?, ?, ?)',
  [userName, village, contact, description, userId]
);
      res.render('report-success', { faultId: result.insertId });
    } catch (error) {
      console.error(error);
      res.send('Error reporting fault. Please try again.');
    }
  }

  
static async resolveByUser(req, res) {
  const faultId = req.params.id;
  const { resolved } = req.body;

  try {
    await pool.query(
      'UPDATE faults SET userResolved = ?, status = IF(technicianResolved AND ?, "Completed", status) WHERE id = ?',
      [resolved === 'true', resolved === 'true', faultId]
    );
    res.redirect('/user-options');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error updating resolution status from user.');
  }
}

static async resolveByTechnician(req, res) {
  const faultId = req.params.id;
  const { resolved } = req.body;

  try {
    await pool.query(
      'UPDATE faults SET technicianResolved = ?, status = IF(userResolved AND ?, "Completed", status) WHERE id = ?',
      [resolved === 'true', resolved === 'true', faultId]
    );
    res.redirect('/technician-dashboard');
  } catch (err) {
    console.error('Technician resolve error:', err);

    res.status(500).send('Error updating resolution status from technician.');
  }
}

static async closeComplaint(req, res) {
  const faultId = req.params.id;
  const { close } = req.body;

  try {
    if (close === 'true') {
      await pool.query(
        'UPDATE faults SET isClosed = TRUE WHERE id = ?',
        [faultId]
      );
    }
    res.redirect('/admin/dashboard');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error closing complaint.');
  }
}




  // // render admin login 
  // static adminLoginPage(req, res) {
  //   res.render('admin-login');
  // }

  // // processing admin login
  // static async adminLogin(req, res) {
  //   const { email, password } = req.body;
  //   try {
  //     const [admins] = await pool.query('SELECT * FROM users WHERE email = ? AND role = "admin"', [email]);
  //     if (admins.length === 0 || admins[0].password !== password) { 
  //       return res.send('Invalid admin email or password');
  //     }
  //     req.session.adminId = admins[0].id;
  //     res.redirect('/admin/dashboard');
  //   } catch (error) {
  //     console.error(error);
  //     res.send('Login error');
  //   }
  // }

  // rendering admin dashboard 
  static async adminDashboard(req, res) {
    try {
      if (!req.session.userId || req.session.userRole !== 'admin') return res.redirect('/login?role=admin');

      const [faults] = await pool.query('SELECT * FROM faults');
      const [technicians] = await pool.query('SELECT * FROM users WHERE role = "technician"');

      res.render('admin-dashboard', { faults, technicians });
    } catch (error) {
      console.error(error);
      res.send('Error loading admin dashboard');
    }
  }

 // assigning technician
static async assignTechnician(req, res) {
  try {
    const id = req.params.id;
    const technicianName = req.body.technicianName;

    console.log(`Assigning technician "${technicianName}" to fault ID ${id}`);

    const [result] = await pool.query(
      'UPDATE faults SET assignedTechnician = ?, assignedTechnicianName = ?, status = "Assigned" WHERE id = ?',
      [technicianName, technicianName, id]
    );

    console.log('Rows affected:', result.affectedRows);

    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error(error);
    res.send('Error assigning technician');
  }
}

static async technicianDashboard(req, res) {
  try {
    if (!req.session.userId || req.session.userRole !== 'technician') return res.redirect('/login?role=technician');

    // Fetch faults assigned to this technician by their name
    const [faults] = await pool.query(
      'SELECT * FROM faults WHERE assignedTechnician = ?',
      [req.session.userName]
    );

    res.render('technician-dashboard', { faults, technician: { name: req.session.userName } });

  } catch (error) {
    console.error(error);
    res.send('Error loading technician dashboard');
  }
}


}
module.exports = FrontController;
