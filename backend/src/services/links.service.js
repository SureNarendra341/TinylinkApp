import pool from "../config/db.js";

export async function createLink({ code, url }) {
  const exists = await pool.query(
    "SELECT code FROM links WHERE code = $1",
    [code]
  );

  if (exists.rows.length > 0) {
    return { error: "Code already exists" };
  }

  const result = await pool.query(
    `INSERT INTO links (code, target_url)
     VALUES ($1, $2)
     RETURNING *`,
    [code, url]
  );

  return result.rows[0];
}

export async function getAllLinks() {
  const result = await pool.query(
    `SELECT * FROM links ORDER BY created_at DESC`
  );
  return result.rows;
}

export async function getLinkByCode(code) {
  const result = await pool.query(
    "SELECT * FROM links WHERE code = $1",
    [code]
  );
  return result.rows[0];
}

export async function incrementClick(code) {
  await pool.query(
    `UPDATE links 
     SET clicks = clicks + 1, last_clicked = NOW()
     WHERE code = $1`,
    [code]
  );
}

export async function deleteLink(code) {
  const result = await pool.query(
    "DELETE FROM links WHERE code = $1 RETURNING *",
    [code]
  );
  return result.rows[0];
}
