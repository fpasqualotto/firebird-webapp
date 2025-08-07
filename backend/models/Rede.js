module.exports = {
  getAll: async () => {
    const sql = 'SELECT * FROM REDES';
    return await require('../config/db').query(sql);
  },
  
  create: async (nome, descricao) => {
    const sql = 'INSERT INTO REDES (NOME, DESCRICAO) VALUES (?, ?)';
    return await require('../config/db').query(sql, [nome, descricao]);
  }
};