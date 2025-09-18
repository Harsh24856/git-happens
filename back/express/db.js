// back/database/pg.js
const { Pool } = require("pg");

const pool =new Pool({
    user: process.env.PG_USER,       
    host: process.env.PG_HOST,       
    database: process.env.PG_DATABASE, 
    password: process.env.PG_PASSWORD,
    port: 5432,
  });
pool.on("error", (err) => {
  console.error("Unexpected PG error:", err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};