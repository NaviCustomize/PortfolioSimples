import React from 'react';
import Header from './components/Header';
import Secao from './components/Secao';
import Rodape from './components/Rodape';
import './App.css'; 

export default function App() {
  return (
    <div className="app-container">
      <Header />
      
      <main className="conteudo-principal">
        <Secao />
      </main>

      <Rodape />
    </div>
  );
}
