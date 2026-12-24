import { Suspense } from "react";
import { connection } from "next/server";
import Confetti from "./confetti";

const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1&with_children=false";

async function fetchTotalContents() {
  try {
    const response = await fetch(CONTENTS_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const total = Number(response.headers.get("x-pagination-total-rows"));
    if (!total) throw new Error("Cabeçalho de paginação ausente");

    return total;
  } catch (error) {
    console.error("Falha ao consultar a API do TabNews:", error);
    return null;
  }
}

async function TotalContents() {
  // Garante a consulta a cada acesso, e não durante o build.
  await connection();
  const total = await fetchTotalContents();

  if (total === null) {
    return <p className="total">Total de conteúdos indisponível no momento</p>;
  }

  return (
    <p className="total">
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense fallback={<p className="total">Carregando total…</p>}>
        <TotalContents />
      </Suspense>
      <a className="button" href="https://www.tabnews.com.br">
        Visitar o TabNews oficial
      </a>
    </main>
  );
}
