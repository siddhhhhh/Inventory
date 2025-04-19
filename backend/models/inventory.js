const { v4: uuidv4 } = require('uuid');

module.exports = (db) => {
  return {
    async create(itemData) {
      const query = `
        INSERT INTO inventory(
          id, name, category, quantity, price, status, last_updated
        )
        VALUES($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `;
      
      // Determine status based on quantity
      let status = "In Stock";
      if (itemData.quantity <= 0) {
        status = "Out of Stock";
      } else if (itemData.quantity < 10) {
        status = "Low Stock";
      }

      const values = [
        itemData.id || uuidv4(),
        itemData.name,
        itemData.category,
        itemData.quantity || 0,
        itemData.price || 0.0,
        status,
        new Date()
      ];

      const { rows } = await db.query(query, values);
      return rows[0];
    },

    async update(id, updates) {
      const fields = [];
      const values = [];
      let paramCount = 1;

      // Build dynamic query based on provided updates
      for (const [key, value] of Object.entries(updates)) {
        if (key === 'quantity' && typeof value === 'number') {
          // Update status based on new quantity
          updates.status = "In Stock";
          if (value <= 0) updates.status = "Out of Stock";
          else if (value < 10) updates.status = "Low Stock";
          fields.push(`status = $${paramCount++}`);
          values.push(updates.status);
        }
        
        fields.push(`${key} = $${paramCount++}`);
        values.push(value);
      }

      // Always update last_updated
      fields.push(`last_updated = $${paramCount++}`);
      values.push(new Date());

      const query = `
        UPDATE inventory
        SET ${fields.join(', ')}
        WHERE id = $${paramCount}
        RETURNING *
      `;
      values.push(id);

      const { rows } = await db.query(query, values);
      return rows[0];
    },

    async findById(id) {
      const { rows } = await db.query(
        'SELECT * FROM inventory WHERE id = $1',
        [id]
      );
      return rows[0];
    },

    async findAll() {
      const { rows } = await db.query('SELECT * FROM inventory');
      return rows;
    },

    async delete(id) {
      const { rowCount } = await db.query(
        'DELETE FROM inventory WHERE id = $1',
        [id]
      );
      return rowCount > 0;
    }
  };
};