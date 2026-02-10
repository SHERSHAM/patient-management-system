const express = require('express');
const { Client } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const client = new Client({
  user: 'postgres',
  host: '127.0.0.1',
  database: 'health_hub_pro',
  password: '123',
  port: 5432,
});

client.connect().catch(err => {
  console.error('Database connection failed:', err);
  process.exit(1);
});

// Generic query endpoint
app.get('/api/db/:table', async (req, res) => {
  const { table } = req.params;
  const { ascending, limit } = req.query;
  
  try {
    const allowedTables = ['departments', 'doctors', 'patients', 'medicines', 'appointments', 'medical_records', 'billing'];
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: 'Invalid table' });
    }

    let query = `SELECT * FROM public.${table}`;
    const params = [];

    if (ascending !== undefined) {
      query += ` ORDER BY created_at ${ascending === 'true' ? 'ASC' : 'DESC'}`;
    }

    if (limit) {
      query += ` LIMIT $${params.length + 1}`;
      params.push(parseInt(limit));
    }

    const result = await client.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Query error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Insert endpoint
app.post('/api/db/:table', async (req, res) => {
  const { table } = req.params;
  const data = req.body;

  try {
    const allowedTables = ['departments', 'doctors', 'patients', 'medicines', 'appointments', 'medical_records', 'billing'];
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: 'Invalid table' });
    }

    const columns = Object.keys(data).join(', ');
    const values = Object.values(data);
    const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');

    const query = `INSERT INTO public.${table} (${columns}) VALUES (${placeholders}) RETURNING *`;
    const result = await client.query(query, values);

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Insert error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete endpoint
app.delete('/api/db/:table/:id', async (req, res) => {
  const { table, id } = req.params;

  try {
    const allowedTables = ['departments', 'doctors', 'patients', 'medicines', 'appointments', 'medical_records', 'billing'];
    if (!allowedTables.includes(table)) {
      return res.status(400).json({ error: 'Invalid table' });
    }

    const query = `DELETE FROM public.${table} WHERE id = $1`;
    await client.query(query, [id]);

    res.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
  console.log('Connected to local PostgreSQL database: health_hub_pro');
});
