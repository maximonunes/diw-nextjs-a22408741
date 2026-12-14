"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { Product } from "@/models/interfaces";
import { API_URL, fetcher } from "@/lib/api";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";

export default function ProdutoPage() {
  //
  // A. Gestão de Estados (parâmetro do URL: /produtos/3 → id = "3")
  const { id } = useParams<{ id: string }>();

  //
  // B. Fetch de Dados
  const {
    data: produto,
    error,
    isLoading,
  } = useSWR<Product>(`${API_URL}/products/${id}`, fetcher);

  //
  // G. Renderização
  if (error) return <p>Erro ao carregar o produto.</p>;
  if (isLoading || !produto) return <p>A carregar produto...</p>;

  return (
    <div className="flex flex-col gap-4">
      <ProdutoDetalhe produto={produto} />
      <Link
        href="/produtos"
        className="self-start rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
      >
        ← Voltar aos produtos
      </Link>
    </div>
  );
}
