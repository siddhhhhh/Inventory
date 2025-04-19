const db = require("../config/db");
const bcrypt = require("bcryptjs");

const createUser = async ({ name, email, password, role = "staff", avatar = "/avatars/default.png" }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const query = `
    INSERT INTO users (id, name, email, password, role, avatar)
    VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)
    RETURNING *;
  `;
  const values = [name, email, hashedPassword, role, avatar];
  const result = await db.query(query, values);
  return result.rows[0];
};

const findUserByEmail = async (email) => {
  const result = await db.query(`SELECT * FROM users WHERE email = $1`, [email]);
  return result.rows[0];
};

const checkPassword = async (inputPassword, hashedPassword) => {
  return await bcrypt.compare(inputPassword, hashedPassword);
};

module.exports = {
  createUser,
  findUserByEmail,
  checkPassword,
};
