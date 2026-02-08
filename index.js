const connection = require('./db');

connection.query('SELECT * FROM empleados', (err, results) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('Empleados:', results);
});