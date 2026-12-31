import { defineConfig } from "vitest/config";

// O servidor de teste roda em modo de produção, em que o Next.js não carrega o
// .env.development. Variáveis já definidas no ambiente têm prioridade.
process.loadEnvFile(".env.development");

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/server.mjs",
    testTimeout: 15_000,
    // Reprova o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
