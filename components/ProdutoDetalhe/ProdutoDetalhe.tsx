import Image from "next/image";
import { Product } from "@/models/interfaces";
import { imagemUrl } from "@/lib/api";

interface ProdutoDetalheProps {
  produto: Product;
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  //
  // G. Renderização
  return (
    <article className="m-2 flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow">
      <Image
        src={imagemUrl(produto.image)}
        alt={produto.title}
        width={250}
        height={250}
        className="h-60 w-auto object-contain"
      />
      <h2 className="text-center text-xl">{produto.title}</h2>
      <p className="text-sm text-gray-600">Categoria: {produto.category}</p>
      <p className="text-center">{produto.description}</p>
      <p className="text-2xl font-bold">{produto.price} €</p>
      <p aria-label={`Rating ${produto.rating.rate} de 5`}>
        ⭐ {produto.rating.rate} ({produto.rating.count} avaliações)
      </p>
    </article>
  );
}
