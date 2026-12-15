"use client";

import { Suspense } from "react";
import useSWR from "swr";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Product } from "@/models/interfaces";
import ProdutoDetalhe from "@/components/ProdutoDetalhe/ProdutoDetalhe";

const fetcher = async (url: string): Promise<Product> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Erro ao obter produto");
  }
  return response.json();
};

function ProdutoPageContent() {
  const params = useParams<{ id: string }>();
  const { data, error, isLoading } = useSWR<Product>(
    `https://deisishop.pw.deisi.ulusofona.pt/products/${params.id}`,
    fetcher
  );

  if (error) return <p>Falha ao carregar o produto!</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Produto inexistente</p>;

  return (
    <main className="p-4">
      <Link href="/produtos" className="underline">← Voltar</Link>
      <ProdutoDetalhe product={data} />
    </main>
  );
}

export default function ProdutoPage() {
  return (
    <Suspense fallback={<p>A carregar...</p>}>
      <ProdutoPageContent />
    </Suspense>
  );
}