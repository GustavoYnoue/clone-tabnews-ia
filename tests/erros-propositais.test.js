import { expect, inject, test, vi } from "vitest";

const baseUrl = inject("baseUrl");

test("usa um mock", async () => {
  const variavelNaoUsada = 1;
  const fetchMock = vi.fn().mockResolvedValue({ status: 200 });

  const response = await fetchMock(baseUrl);

  expect(response.status).toBe(200);
});

test("tem um expect que nunca é executado", () => {
  const respostas = [];

  for (const resposta of respostas) {
    expect(resposta.status).toBe(200);
  }
});
