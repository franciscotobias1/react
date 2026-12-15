"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { Product } from "@/models/interfaces";
import ProdutoCard from "@/components/ProdutoCard/ProdutoCard";

interface RespostaCompra {
  totalCost?: string;
  reference?: string;
  message?: string;
  error?: string;
}

const fetcher = async (url: string): Promise<Product[]> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Erro ao obter produtos");
  }
  return response.json();
};

export default function ProdutosPage() {
  const [search, setSearch] = useState("");
  const [ordenacao, setOrdenacao] = useState("nome-asc");
  const [filteredData, setFilteredData] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [name, setName] = useState("");
  const [student, setStudent] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [resposta, setResposta] = useState<RespostaCompra | null>(null);

  const { data, error, isLoading } = useSWR<Product[]>(
    "https://deisishop.pw.deisi.ulusofona.pt/products",
    fetcher
  );

  useEffect(() => {
    const guardado = localStorage.getItem("cart");
    if (guardado) setCart(JSON.parse(guardado));
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (carregado) localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, carregado]);

  useEffect(() => {
    if (!data) return;
    const lista = data.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
    if (ordenacao === "nome-asc") lista.sort((a, b) => a.title.localeCompare(b.title));
    if (ordenacao === "nome-desc") lista.sort((a, b) => b.title.localeCompare(a.title));
    if (ordenacao === "preco-asc") lista.sort((a, b) => Number(a.price) - Number(b.price));
    if (ordenacao === "preco-desc") lista.sort((a, b) => Number(b.price) - Number(a.price));
    setFilteredData(lista);
  }, [data, search, ordenacao]);

  const total = cart.reduce((soma, p) => soma + Number(p.price), 0);

  function adicionar(product: Product) {
    setCart([...cart, product]);
  }

  function remover(index: number) {
    setCart(cart.filter((_, i) => i !== index));
  }

  function comprar() {
    fetch("https://deisishop.pw.deisi.ulusofona.pt/buy", {
      method: "POST",
      body: JSON.stringify({
        products: cart.map((product) => product.id),
        name: name,
        student: student,
        coupon: coupon,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(response.statusText);
        }
        return response.json();
      })
      .then((result) => {
        setResposta(result);
        if (!result.error) setCart([]);
      })
      .catch(() => {
        setResposta({ error: "Erro ao comprar" });
      });
  }

  if (error) return <p>Falha ao carregar os produtos da loja!</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Sem dados!</p>;

  return (
    <main className="p-4">
      <h1>Produtos</h1>

      <input
        type="text"
        placeholder="Pesquisar produto..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="border rounded px-2 mr-2"
      />

      <select
        value={ordenacao}
        onChange={(event) => setOrdenacao(event.target.value)}
        className="border rounded px-2"
      >
        <option value="nome-asc">Nome (A-Z)</option>
        <option value="nome-desc">Nome (Z-A)</option>
        <option value="preco-asc">Preço (crescente)</option>
        <option value="preco-desc">Preço (decrescente)</option>
      </select>

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4 mt-4">
        {filteredData.map((product) => (
          <ProdutoCard
            key={product.id}
            product={product}
            onAdd={() => adicionar(product)}
          />
        ))}
      </section>

      <h2 className="mt-6 font-bold">Carrinho</h2>
      {cart.length === 0 && <p>O carrinho está vazio</p>}
      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cart.map((product, index) => (
          <ProdutoCard
            key={index}
            product={product}
            onRemove={() => remover(index)}
          />
        ))}
      </section>
      <p className="mt-2">Total: {total.toFixed(2)} €</p>

      <input
        type="text"
        placeholder="O seu nome"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="border rounded px-2 mr-2 mt-2"
      />

      <label className="block mt-2">
        <input
          type="checkbox"
          checked={student}
          onChange={(event) => setStudent(event.target.checked)}
        />{" "}
        Estudante DEISI
      </label>

      <input
        type="text"
        placeholder="Cupão de desconto"
        value={coupon}
        onChange={(event) => setCoupon(event.target.value)}
        className="border rounded px-2 mr-2 mt-2"
      />

      <button onClick={comprar} className="border rounded px-3">Comprar</button>

      {resposta && (
        <section className="mt-4">
          {resposta.error ? (
            <p>{resposta.error}</p>
          ) : (
            <>
              <p>{resposta.message}</p>
              <p>Total: {resposta.totalCost} €</p>
              <p>Referência: {resposta.reference}</p>
            </>
          )}
        </section>
      )}
    </main>
  );
}