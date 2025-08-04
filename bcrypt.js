const bcrypt = require('bcrypt');
bcrypt.hash('yourpassword', 10).then(console.log);
