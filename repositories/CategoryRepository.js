import pool from "../database/connection.js";

class CategoryRepository {
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM categorias');
    return rows;
  }

  async getByld(id) {
    const [rows] = await pool.query(`SELECT * FROM categorias WHERE id = ?`, [id]);
    return rows[0]
  }

  async createCategory(categoria){ 
  const [result] = await pool.query(`INSERT INTO categorias (
    nome, descricao, status
    ) VALUES (?, ?, ?)`,
    [
      categoria.nome,
      categoria.descricao,
      categoria.status
    ]
  )

  return result.insertId;
}

async updateCategory(id, categoria){
  const {nome, descricao} = categoria
  const [result] = await pool.query(`UPDATE categorias SET nome = ?, descricao = ? WHERE id = ? `, [nome, descricao, id])

  return result.affectedRows;
}

async deleteCategory(id){
  const [result] = await pool.query(`DELETE FROM categorias WHERE id = ?`, [id])
  return result.affectedRows
}

async updateStatus(id, status) {
const [rows] = await pool.query(`UPDATE categorias SET status = ? WHERE id = ?`, [status, id]);
return rows; 
}
}

export default new CategoryRepository()
