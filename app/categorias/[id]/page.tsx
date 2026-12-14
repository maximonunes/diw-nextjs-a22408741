"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { Category, Product } from "@/models/interfaces";
import { API_URL, fetcher } from "@/lib/api";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";

export default function CategoriaPage() {
  //
  // A. Gestão de Estados (parâmetro do URL: /categorias/2 → id = "2")
  const { id } = useParams<{ id: string }>();

  //
  // B. Fetch de Dados
  const { data: categoria } = useSWR<Category>(
    `${API_URL}/categories/${id}`,
    fetcher,
  );
  // a API filtra os produtos pela categoria com ?category_id=
  const { data, error, isLoading } = useSWR<Product[]>(
    `${API_URL}/products?category_id=${id}`,
    fetcher,
  );

  //
  // G. Renderização
  if (error) return <p>Erro ao carregar os produtos.</p>;
  if (isLoading) return <p>A carregar produtos...</p>;

  return (
    <div className="flex flex-col gap-4">
      <h2>{categoria?.name ?? "Categoria"}</h2>
      {data?.length === 0 && <p>Sem produtos nesta categoria.</p>}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {data?.map((produto) => (
          <ProdutoCard key={produto.id} produto={produto} />
        ))}
      </div>
      <Link
        href="/categorias"
        className="self-start rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
      >
        ← Voltar às categorias
      </Link>
    </div>
  );
}
