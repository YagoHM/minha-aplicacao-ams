import React, { useState } from 'react';
import './Produtos.css';

function Produtos() {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [categoria, setCategoria] = useState('');
  const [produtos, setProdutos] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!nome || !preco) return;
    const novoProduto = {
      id: Date.now(),
      nome,
      preco,
      categoria
    };
    setProdutos([...produtos, novoProduto]);
    setNome('');
    setPreco('');
    setCategoria('');
  }

  return (
    <div className="produtos-container">
      <form className="produto-form" onSubmit={handleSubmit}>
        <div className="campo">
          <label>Nome</label>
          <input
            type="text"
            value={nome}
            onChange={e => setNome(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>Preço</label>
          <input
            type="number"
            value={preco}
            onChange={e => setPreco(e.target.value)}
          />
        </div>

        <div className="campo">
          <label>Categoria</label>
          <input
            type="text"
            value={categoria}
            onChange={e => setCategoria(e.target.value)}
          />
        </div>

        <button type="submit">Cadastrar</button>
      </form>

      <table className="tabela-produtos">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Categoria</th>
          </tr>
        </thead>
        <tbody>
          {produtos.length === 0 ? (
            <tr>
              <td colSpan="3" className="sem-produtos">
                Nenhum produto cadastrado
              </td>
            </tr>
          ) : (
            produtos.map(produto => (
              <tr key={produto.id}>
                <td>{produto.nome}</td>
                <td>R$ {Number(produto.preco).toFixed(2)}</td>
                <td>{produto.categoria}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Produtos;
