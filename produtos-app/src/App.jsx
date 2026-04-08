import { useState } from "react";
import CardProduto from "./components/CardProduto";

const PRODUTOS_INICIAIS = [
  { id: 1, nome: "Fone Bluetooth X200", preco: 199.9, adicionado: false },
  { id: 2, nome: "Teclado Mecânico K68", preco: 349.0, adicionado: true },
  { id: 3, nome: "Mouse Gamer M5", preco: 159.9, adicionado: false },
  { id: 4, nome: "Monitor 24'' Full HD", preco: 899.0, adicionado: false },
  { id: 5, nome: "Webcam HD C920", preco: 299.9, adicionado: true },
  { id: 6, nome: "Headset Gamer H500", preco: 249.9, adicionado: false },
];

export default function App() {
  const [produtos, setProdutos] = useState(PRODUTOS_INICIAIS);

  const alternarCarrinho = (id) => {
    setProdutos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, adicionado: !p.adicionado } : p))
    );
  };

  return (
    <main style={{ padding: 24, display: "grid", gap: 16 }}>
      <h1 style={{ margin: 0, fontFamily: "system-ui, sans-serif" }}>Vitrine</h1>
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 16,
        }}
      >
        {produtos.map((p) => (
          <CardProduto
            key={p.id}
            nome={p.nome}
            preco={p.preco}
            adicionado={p.adicionado}
            onAdicionar={() => alternarCarrinho(p.id)}
          />
        ))}
      </section>
    </main>
  );
}