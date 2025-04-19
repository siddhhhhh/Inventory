const { v4: uuidv4 } = require('uuid');

module.exports = (db) => {
  return {
    async create(transactionData) {
      const query = `
        INSERT INTO transactions(
          id, type, quantity, date, status, notes, 
          reversed_transaction_id, actor_id, item_id
        )
        VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
      `;
      
      const values = [
        transactionData.id || uuidv4(),
        transactionData.type,
        transactionData.quantity,
        transactionData.date || new Date(),
        transactionData.status || 'completed',
        transactionData.notes,
        transactionData.reversedTransactionId,
        transactionData.actorId,
        transactionData.itemId
      ];

      const { rows } = await db.query(query, values);
      return rows[0];
    },

    async findById(id) {
      const { rows } = await db.query(
        'SELECT * FROM transactions WHERE id = $1',
        [id]
      );
      return rows[0];
    },

    async findByItemId(itemId) {
      const { rows } = await db.query(
        'SELECT * FROM transactions WHERE item_id = $1 ORDER BY date DESC',
        [itemId]
      );
      return rows;
    },

    async findByActorId(actorId) {
      const { rows } = await db.query(
        'SELECT * FROM transactions WHERE actor_id = $1 ORDER BY date DESC',
        [actorId]
      );
      return rows;
    },

    async updateStatus(id, newStatus) {
      const { rows } = await db.query(
        `UPDATE transactions 
         SET status = $1 
         WHERE id = $2 
         RETURNING *`,
        [newStatus, id]
      );
      return rows[0];
    },

    async reverseTransaction(originalTransactionId, reversalData) {
      // First get the original transaction
      const original = await this.findById(originalTransactionId);
      if (!original) throw new Error('Original transaction not found');

      // Create the reversal transaction
      const reversal = await this.create({
        ...reversalData,
        type: `reversed_${original.type}`,
        quantity: original.quantity,
        reversed_transaction_id: originalTransactionId,
        item_id: original.item_id,
        actor_id: reversalData.actorId
      });

      // Update original transaction to mark it as reversed
      await db.query(
        `UPDATE transactions 
         SET reversed_transaction_id = $1 
         WHERE id = $2`,
        [reversal.id, originalTransactionId]
      );

      return reversal;
    }
  };
};