const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'parrot web app'
});

connection.connect((err) => {
  if (err) throw err;
  console.log('MySQL Connected... ✅');
});

module.exports = connection; // This allows server.js to use this connection