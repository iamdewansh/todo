import { Client, Pool } from 'pg';

const pool = new Pool({
	connectionString: process.env.SUPABASE_URI,
	connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
	console.error('Unexpected database error:', err);
});
pool.query(`select now()`)
	.then(() => {
		console.log('Database connected successfully');
	})
	.catch((err) => {
		console.error('Database connection failed:', err);
	});
export default pool;
