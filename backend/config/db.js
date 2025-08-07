const Firebird = require('node-firebird');

const options = {
  host: 'localhost',
  port: 3050,
  database: 'C:\\SISMECBDE\\FIREBIRD-APP.FDB',
  user: 'SYSDBA',
  password: 'piril@mpo',
  lowercase_keys: false,
  role: null,
  pageSize: 4096
};

exports.connectDB = () => {
  // Testa a conexão com o Firebird
  Firebird.attach(options, (err, db) => {
    if (err) throw err;
    console.log('Conectado ao Firebird');
    db.detach();
  });
};

exports.query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    Firebird.attach(options, (err, db) => {
      if (err) return reject(err);
      
      db.query(sql, params, (err, result) => {
        db.detach();
        if (err) return reject(err);
        resolve(result);
      });
    });
  });
};