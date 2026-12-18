import http from "node:http";
import pg from "pg";
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
http.createServer(async (req, res) => {
  await pool.query("create table if not exists v (id serial primary key)");
  await pool.query("insert into v default values");
  const { rows } = await pool.query("select count(*)::int as n from v");
  res.end(`${process.env.MESSAGE} | passages=${rows[0].n} | secret=${process.env.SECRET_KEY ? "présent" : "absent"}\n`);
}).listen(process.env.PORT || 3000);
