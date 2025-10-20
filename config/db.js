import mysql from "mysql2/promise";
import 'dotenv/config';

const {
  DB_HOST,
  DB_USER,
  DB_PORT,
  DB_PASSWORD,
  DB_NAME,
  DB_CONNECTION_LIMIT,
  DB_MAX_IDLE,
  DB_IDLE_TIMEOUT_MS,
  DB_ACQUIRE_TIMEOUT_MS,
  DB_CONNECT_RETRY_MAX,
  DB_SSL, // "true" or "false"
  NODE_ENV
} = process.env;

// ---------- 1) Basic env validation ----------
function assertEnv(ctx) {
  const missing = [];
  if (!DB_HOST) missing.push('DB_HOST');
  if (!DB_USER) missing.push('DB_USER');
  if (!DB_PORT) missing.push('DB_PORT');
  if (!DB_PASSWORD) missing.push('DB_PASSWORD');
  if (!DB_NAME) missing.push('DB_NAME');
  if (missing.length) {
    throw new Error(`Missing required DB env vars: ${missing.join(', ')} (${ctx})`);
  }
}
try {
  assertEnv('pool init');
} catch (err) {
  console.error(err.message);
  process.exit(1);
}

// ---------- 2) Helper parse ints with defaults ----------
const connectionLimit = parseInt(DB_CONNECTION_LIMIT, 10) || 50; // tuneable
const maxIdle = parseInt(DB_MAX_IDLE, 10) || 20;
const idleTimeout = parseInt(DB_IDLE_TIMEOUT_MS, 10) || 60_000; // ms
const acquireTimeout = parseInt(DB_ACQUIRE_TIMEOUT_MS, 10) || 10_000; // ms
const maxConnectRetries = parseInt(DB_CONNECT_RETRY_MAX, 10) || 5;

// ---------- 3) TLS/SSL option (optional) ----------
const ssl = (DB_SSL === 'true') ? { rejectUnauthorized: true } : undefined;

// ---------- 4) Create the pool ----------
const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  port: Number(DB_PORT),
  password: DB_PASSWORD,
  database: DB_NAME,

  waitForConnections: true,
  connectionLimit,   // max connections in pool
  maxIdle,           // keep some idle
  idleTimeout,       // ms to close idle
  queueLimit: 0,     // 0 => unlimited queue (can change if needed)
  // timeouts:
  connectTimeout: 10_000,     // ms to attempt connection
  acquireTimeout,             // ms to wait to get connection from pool
  // keepalive:
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  // optional ssl (for managed DB like RDS with TLS)
  ...(ssl ? { ssl } : {}),
  // recommended:
  decimalNumbers: true // (optional): return DECIMAL as numbers rather than strings
});

// ---------- 5) Ping with exponential backoff (initial health check) ----------
async function pingWithRetry(maxRetries = maxConnectRetries) {
  let attempt = 0;
  const baseDelay = 500; // ms
  while (attempt <= maxRetries) {
    try {
      const conn = await pool.getConnection();
      await conn.ping();
      conn.release();
      console.log(`MySQL DB connected and healthy: ${DB_NAME}`);
      return;
    } catch (err) {
      attempt++;
      console.error(`MySQL ping attempt ${attempt} failed: ${err.message}`);
      if (attempt > maxRetries) {
        console.error('MySQL: reached max retry attempts. Exiting process.');
        process.exit(1);
      }
      const delay = Math.min(5000, baseDelay * 2 ** attempt); // cap delay
      console.log(`Retrying DB connection in ${delay}ms...`);
      await new Promise(res => setTimeout(res, delay));
    }
  }
}

// run initial ping (async)
pingWithRetry().catch(err => {
  console.error('Unexpected error in pingWithRetry:', err);
  process.exit(1);
});

// ---------- 6) Safe helper to execute queries with automatic connection release ----------
/**
 * getConnectionSafe - wrapper returning connection and a release helper
 * usage:
 * const { conn, release } = await getConnectionSafe();
 * try { await conn.query(...); } finally { release(); }
 */
async function getConnectionSafe() {
  const conn = await pool.getConnection();
  // attach error handler for this connection to log unexpected errors
  conn.on('error', (err) => {
    console.error('MySQL connection error (on conn):', err.message);
  });
  const release = () => {
    try { conn.release(); } catch (e) { /* ignore */ }
  };
  return { conn, release };
}

// ---------- 7) Pool monitoring (lightweight) ----------
function logPoolStats() {
  // NOTE: these are internal properties of mysql2 pool; accessible but not official API
  // Use them for monitoring / ops info only.
  const all = pool._allConnections?.length ?? 'n/a';
  const free = pool._freeConnections?.length ?? 'n/a';
  const queue = pool._connectionQueue?.length ?? 'n/a';
  console.log(`DB Pool Stats - total:${all} free:${free} queued:${queue}`);
}
if (NODE_ENV !== 'production') {
  // log occasionally in dev; in prod wire to metrics/Prometheus instead
  setInterval(logPoolStats, 60_000).unref();
}

// ---------- 8) Graceful shutdown ----------
async function shutdownPool(signal) {
  try {
    console.log(`Received ${signal} — closing DB pool...`);
    // stop accepting new work then close pool
    await pool.end(); // waits for connections to finish then closes
    console.log('MySQL pool closed. Exiting.');
    process.exit(0);
  } catch (err) {
    console.error('Error during pool shutdown:', err);
    process.exit(1);
  }
}
process.on('SIGINT', () => shutdownPool('SIGINT'));
process.on('SIGTERM', () => shutdownPool('SIGTERM'));

// export helpers
export default pool;
export { getConnectionSafe, logPoolStats, pingWithRetry };
