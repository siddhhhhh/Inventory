const { v4: uuidv4 } = require('uuid');

module.exports = (db) => {
  return {
    async create(userData) {
      const { rows } = await db.query(
        `INSERT INTO users(
          id, email, password, role, created_at, updated_at
        )
        VALUES($1, $2, $3, $4, $5, $5)
        RETURNING *`,
        [
          uuidv4(),
          userData.email,
          userData.password,
          userData.role || 'staff',
          new Date()
        ]
      );
      return rows[0];
    },

    async findByEmail(email) {
      const { rows } = await db.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );
      return rows[0];
    },

    async findById(id) {
      const { rows } = await db.query(
        'SELECT * FROM users WHERE id = $1',
        [id]
      );
      return rows[0];
    },

    async update(id, updates) {
      const fields = [];
      const values = [];
      let paramCount = 1;

      for (const [key, value] of Object.entries(updates)) {
        fields.push(`${key} = $${paramCount++}`);
        values.push(value);
      }

      // Always update the updated_at field
      fields.push(`updated_at = $${paramCount++}`);
      values.push(new Date());

      const query = `
        UPDATE users
        SET ${fields.join(', ')}
        WHERE id = $${paramCount}
        RETURNING *
      `;
      values.push(id);

      const { rows } = await db.query(query, values);
      return rows[0];
    }
  };
};