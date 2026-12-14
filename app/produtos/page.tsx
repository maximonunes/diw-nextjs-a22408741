"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { BuyRequest, BuyResponse, Product } from "@/models/interfaces";
import { API_URL, fetcher } from "@/lib/api";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";

//
// D. Funções utilitárias
function lerCarrinho(): Product[] {
  if (typeof window === "undefined") return [];
  const guardado = localStorage.getItem("cart");
  return guardado ? JSON.parse(guardado) : [];
}

function guardarCarrinho(cart: Product[]) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function ordenar(lista: Product[], criterio: string): Product[] {
  const copia = [...lista]; // sort altera o array, por isso trabalha-se numa cópia
  switch (criterio) {
    case "nome-asc":
      return copia.sort((a, b) => a.title.localeCompare(b.title));
    case "nome-desc":
      return copia.sort((a, b) => b.title.localeCompare(a.title));
    case "preco-asc":
      return copia.sort((a, b) => Number(a.price) - Number(b.price));
    case "preco-desc":
      return copia.sort((a, b) => Number(b.price) - Number(a.price));
    default:
      return copia;
  }
}

function ProdutosPage() {
  //
  // A. Gestão de Estados
  const [search, setSearch] = useState("");
  const [ordem, setOrdem] = useState("");
  const [filteredData, setFilteredData] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>(lerCarrinho);
  const [estudante, setEstudante] = useState(false);
  const [cupao, setCupao] = useState("");
  const [nome, setNome] = useState("");
  const [resposta, setResposta] = useState<BuyResponse | null>(null);
  const [erroCompra, setErroCompra] = useState("");
  const [aComprar, setAComprar] = useState(false);

  //
  // B. Fetch de Dados
  const { data, error, isLoading } = useSWR<Product[]>(
    `${API_URL}/products`,
    fetcher,
  );

  //
  // C. Transformação/processamento de Dados
  const total = cart.reduce((soma, produto) => soma + Number(produto.price), 0);

  //
  // E. Handlers (interação do utilizador)
  function adicionarAoCarrinho(produto: Product) {
    const novoCart = [...cart, produto];
    setCart(novoCart);
    guardarCarrinho(novoCart);
  }

  function removerDoCarrinho(indice: number) {
    const novoCart = cart.filter((_, i) => i !== indice);
    setCart(novoCart);
    guardarCarrinho(novoCart);
  }

  async function comprar() {
    setErroCompra("");
    setResposta(null);
    setAComprar(true);

    const pedido: BuyRequest = {
      products: cart.map((produto) => produto.id),
      student: estudante,
      coupon: cupao,
      name: nome,
    };

    try {
      const res = await fetch(`${API_URL}/buy`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido),
      });
      const dados = await res.json();

      if (!res.ok) {
        setErroCompra(dados.error ?? `Erro ${res.status} na compra`);
        return;
      }

      setResposta(dados);
      setCart([]); // compra feita: esvazia o carrinho
      guardarCarrinho([]);
    } catch {
      setErroCompra("Não foi possível contactar a API.");
    } finally {
      setAComprar(false);
    }
  }

  //
  // F. Efeitos
  // sempre que a pesquisa, a ordenação ou os dados mudam, recalcula a lista
  useEffect(() => {
    if (!data) return;
    const filtrados = data.filter((produto) =>
      produto.title.toLowerCase().includes(search.toLowerCase()),
    );
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFilteredData(ordenar(filtrados, ordem));
  }, [search, ordem, data]);

  //
  // G. Renderização
  if (error) return <p>Erro ao carregar os produtos.</p>;
  if (isLoading) return <p>A carregar produtos...</p>;

  return (
    <div className="flex flex-col gap-6">
      <h2>DEISI Shop</h2>

      {/* Pesquisa e ordenação */}
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Pesquisar produtos..."
          aria-label="Pesquisar produtos"
          className="flex-1 rounded-lg border bg-white px-3 py-2"
        />
        <select
          value={ordem}
          onChange={(e) => setOrdem(e.target.value)}
          aria-label="Ordenar produtos"
          className="rounded-lg border bg-white px-3 py-2"
        >
          <option value="">Ordenar por...</option>
          <option value="nome-asc">Nome (A-Z)</option>
          <option value="nome-desc">Nome (Z-A)</option>
          <option value="preco-asc">Preço (crescente)</option>
          <option value="preco-desc">Preço (decrescente)</option>
        </select>
      </div>

      {/* Lista de produtos */}
      <section>
        <h3 className="font-bold">Produtos ({filteredData.length})</h3>
        {filteredData.length === 0 && <p>Nenhum produto encontrado.</p>}
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {filteredData.map((produto) => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              textoBotao="+ Carrinho"
              onBotao={adicionarAoCarrinho}
            />
          ))}
        </div>
      </section>

      {/* Carrinho */}
      <section className="rounded-xl bg-blue-100 p-4">
        <h3 className="font-bold">Carrinho ({cart.length})</h3>
        {cart.length === 0 ? (
          <p>O carrinho está vazio.</p>
        ) : (
          <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {cart.map((produto, i) => (
              <ProdutoCard
                key={i}
                produto={produto}
                textoBotao="Remover"
                onBotao={() => removerDoCarrinho(i)}
              />
            ))}
          </div>
        )}
        <p className="text-lg font-bold">Total: {total.toFixed(2)} €</p>

        {/* Comprar */}
        {cart.length > 0 && (
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={estudante}
                onChange={(e) => setEstudante(e.target.checked)}
              />
              Estudante DEISI
            </label>
            <input
              type="text"
              value={cupao}
              onChange={(e) => setCupao(e.target.value)}
              placeholder="Cupão de desconto"
              aria-label="Cupão de desconto"
              className="rounded-lg border bg-white px-3 py-2"
            />
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Nome (opcional)"
              aria-label="Nome"
              className="rounded-lg border bg-white px-3 py-2"
            />
            <button
              onClick={comprar}
              disabled={aComprar}
              className="rounded-lg bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-700 disabled:opacity-50"
            >
              {aComprar ? "A comprar..." : "Comprar"}
            </button>
          </div>
        )}

        {erroCompra && <p className="font-bold text-red-700">{erroCompra}</p>}
      </section>

      {/* Resposta da API depois da compra */}
      {resposta && (
        <section className="rounded-xl bg-green-100 p-4">
          <h3 className="font-bold">Compra efetuada</h3>
          <p>{resposta.message}</p>
          <p>Total pago: {resposta.totalCost} €</p>
          <p>Referência de pagamento: {resposta.reference}</p>
        </section>
      )}
    </div>
  );
}

// o carrinho vem do localStorage, que só existe no browser
export default dynamic(() => Promise.resolve(ProdutosPage), { ssr: false });
