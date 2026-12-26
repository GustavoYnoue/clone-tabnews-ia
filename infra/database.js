import { Pool } from "pg";

function getConnectionConfig() {
  // Um `sslmode` na própria URL tem prioridade sobre o `ssl` daqui.
  if (process.env.DATABASE_URL) {
    return { connectionString: process.env.DATABASE_URL, ssl: true };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  };
}

const pool = new Pool({
  ...getConnectionConfig(),
  connectionTimeoutMillis: 5000,
});

// Sem este listener, a queda de uma conexão ociosa derrubaria o servidor.
pool.on("error", (error) => {
  console.error("Conexão ociosa com o banco encerrada:", error);
});

export function query(text, values) {
  return pool.query(text, values);
}
