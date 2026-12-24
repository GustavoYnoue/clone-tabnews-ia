import { Client } from "pg";
import { expect, inject, onTestFinished, test } from "vitest";

const statusUrl = `${inject("baseUrl")}/api/v1/status`;

async function getStatus() {
  const response = await fetch(statusUrl);
  expect(response.status).toBe(200);
  return response.json();
}

async function connectToDatabase() {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  });
  await client.connect();
  onTestFinished(() => client.end());
  return client;
}

test("GET /api/v1/status retorna a data e a hora atual", async () => {
  const before = Date.now();
  const { updated_at } = await getStatus();
  const after = Date.now();

  const updatedAt = new Date(updated_at);
  expect(updatedAt.toISOString()).toBe(updated_at);
  expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before);
  expect(updatedAt.getTime()).toBeLessThanOrEqual(after);
});

test("GET /api/v1/status retorna a versão e o máximo de conexões do banco", async () => {
  const client = await connectToDatabase();
  const version = await client.query("SHOW server_version");
  const maxConnections = await client.query("SHOW max_connections");

  const { database } = (await getStatus()).dependencies;

  expect(database.version).toBe(
    version.rows[0].server_version.split(" ").at(0),
  );
  expect(database.max_connections).toBe(
    Number(maxConnections.rows[0].max_connections),
  );
});

test("GET /api/v1/status conta as conexões abertas do banco", async () => {
  const client = await connectToDatabase();
  await connectToDatabase();
  await connectToDatabase();

  const { database } = (await getStatus()).dependencies;
  const { rows } = await client.query(
    `SELECT count(*)::int AS total FROM pg_stat_activity
     WHERE datname = current_database() AND backend_type = 'client backend'`,
  );

  // As três deste teste e a do próprio servidor.
  expect(database.opened_connections).toBeGreaterThanOrEqual(4);
  expect(database.opened_connections).toBe(rows[0].total);
});

test("GET /api/v1/status responde sem erro", async () => {
  await getStatus();
});
