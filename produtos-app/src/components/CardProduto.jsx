import styled from 'styled-components';

// Componente de cartão de produto
const Card = styled.article`
  max-width: 320px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fff;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif;
`;

// Título
const Titulo = styled.h3`
  font-size: 1.125rem;
  line-height: 1.4;
  margin: 0;
  color: #111827;
`;

// Preço
const Preco = styled.p`
  font-size: 1rem;
  margin: 0;
  color: #374151;
  font-weight: 600;
`;

// Botão com estilização dinâmica baseada na prop "adicionado"
const Botao = styled.button`
  margin-top: 4px;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.06s ease, opacity 0.2s ease, background 0.2s ease;
  color: #fff;
  background: ${({ adicionado }) => (adicionado ? "#198754" : "#6c757d")};

  &:hover {
    opacity: 0.95;
  }

  &:active {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

export default function CardProduto({ nome, preco, adicionado, onAdicionar }) {
    return (
        <Card>
            <Titulo>{nome}</Titulo>
            <Preco>
                {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </Preco>

            <Botao
                adicionado={adicionado}
                onClick={onAdicionar}
                aria-pressed={adicionado}
                aria-label={adicionado ? "Remover do carrinho" : "Adicionar ao carrinho"}
                title={adicionado ? "Remover do carrinho" : "Adicionar ao carrinho"}
            >
                {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
            </Botao>
        </Card>
    );
}
