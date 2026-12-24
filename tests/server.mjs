import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const HOST = "127.0.0.1";
const START_TIMEOUT = 30_000;

async function getFreePort() {
  const server = createServer().listen(0, HOST);
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

async function waitUntilReady(url, server) {
  const deadline = Date.now() + START_TIMEOUT;

  while (Date.now() < deadline) {
    if (server.exitCode !== null || server.signalCode !== null) {
      throw new Error("O servidor encerrou antes de ficar pronto");
    }
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
      await response.body?.cancel();
      return;
    } catch {
      await sleep(100);
    }
  }

  throw new Error("O servidor demorou demais para ficar pronto");
}

async function stop(server) {
  if (server.exitCode !== null || server.signalCode !== null) return;

  const exited = once(server, "exit");
  server.kill("SIGTERM");
  // Força o encerramento se o servidor não desligar sozinho.
  const forceKill = setTimeout(() => server.kill("SIGKILL"), 5000);
  await exited;
  clearTimeout(forceKill);
}

// Sobe o build de produção antes dos testes e o desliga no final.
export default async function setup(project) {
  const port = await getFreePort();
  const baseUrl = `http://${HOST}:${port}`;

  // Executa o Next.js diretamente, sem o npm, para que o sinal de
  // encerramento chegue ao próprio servidor.
  const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
  const server = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", HOST, "--port", String(port)],
    {
      stdio: ["ignore", "ignore", "inherit"],
      env: { ...process.env, NODE_ENV: "production" },
    },
  );

  try {
    await waitUntilReady(baseUrl, server);
  } catch (error) {
    await stop(server);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stop(server);
}
