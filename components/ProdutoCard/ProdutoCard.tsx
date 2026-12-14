"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/models/interfaces";
import { imagemUrl } from "@/lib/api";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProdutoCardProps {
  produto: Product;
  textoBotao?: string; // ex.: "Adicionar ao carrinho" ou "Remover"
  onBotao?: (produto: Product) => void; // ação do botão (opcional)
}

export default function ProdutoCard({
  produto,
  textoBotao,
  onBotao,
}: ProdutoCardProps) {
  //
  // G. Renderização
  return (
    <article className="flex flex-col items-center gap-2 rounded-xl bg-white p-4 shadow">
      {/* clicar na imagem ou no nome abre o modal com os detalhes */}
      <Dialog>
        <DialogTrigger className="flex cursor-pointer flex-col items-center gap-2">
          <Image
            src={imagemUrl(produto.image)}
            alt={produto.title}
            width={150}
            height={150}
            className="h-36 w-auto object-contain"
          />
          <h3 className="text-center font-bold hover:underline">
            {produto.title}
          </h3>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>{produto.title}</DialogTitle>
          <DialogDescription>Detalhes do produto</DialogDescription>
          <ProdutoDetalhe produto={produto} />
        </DialogContent>
      </Dialog>

      <p className="font-bold">{produto.price} €</p>

      <div className="flex flex-wrap justify-center gap-2">
        <Link
          href={`/produtos/${produto.id}`}
          className="rounded-lg bg-gray-500 px-3 py-1 text-white hover:bg-gray-600"
        >
          +info
        </Link>
        {textoBotao && onBotao && (
          <button
            onClick={() => onBotao(produto)}
            className="rounded-lg bg-blue-500 px-3 py-1 text-white hover:bg-blue-600"
          >
            {textoBotao}
          </button>
        )}
      </div>
    </article>
  );
}
