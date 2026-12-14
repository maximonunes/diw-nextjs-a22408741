"use client";

import Link from "next/link";
import useSWR from "swr";
import { Category } from "@/models/interfaces";
import { API_URL, fetcher } from "@/lib/api";

//
// C. Transformação/processamento de Dados
// a API não tem logos de categorias, por isso cada nome tem um ícone
const logos: Record<string, string> = {
  "T-shirts": "👕",
  Canecas: "☕",
  Meias: "🧦",
};

export default function CategoriasPage() {
  //
  // B. Fetch de Dados
  const { data, error, isLoading } = useSWR<Category[]>(
    `${API_URL}/categories`,
    fetcher,
  );

  //
  // G. Renderização
  if (error) return <p>Erro ao carregar as categorias.</p>;
  if (isLoading) return <p>A carregar categorias...</p>;

  return (
    <div>
      <h2>Categorias</h2>
      <p>Clica numa categoria para veres os seus produtos.</p>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {data?.map((categoria) => (
          <Link
            key={categoria.id}
            href={`/categorias/${categoria.id}`}
            className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 shadow hover:shadow-lg"
          >
            <span className="text-5xl" aria-hidden="true">
              {logos[categoria.name] ?? "📦"}
            </span>
            <h3 className="font-bold">{categoria.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
