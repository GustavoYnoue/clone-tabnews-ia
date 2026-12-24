import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test('a home retorna 200 e mostra "Em Construção"', async () => {
  const response = await fetch(baseUrl);

  expect(response.status).toBe(200);

  const html = await response.text();
  const title = html.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1];
  expect(title).toBe("Em Construção");
});

test("um endereço que não existe retorna 404", async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
});
