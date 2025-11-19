import React from 'react';
// import './App.css';
import Produtos from './Telas/Produtos/Produtos';
import Nav from './Componentes/Navbar/Nav';
function App() {
  return (
    <>
    <Nav/>
    <div className="app">
      <h1>Cadastro de Produtos</h1>
      <Produtos />
    </div>
    </>
  );
}

export default App;
