import React, { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  return (
    <div className="app">
      <h1>Exemplos de useState + React</h1>

      <section>
        <h2>Indentificação: </h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome"
        />
        <p>Olá, {name || 'visitante'}!</p>
      </section>

      <section>
        <h2>Adicionar Itens</h2>
        <button disabled={count === 0} onClick={() => setCount(count - 1)}>-</button>
        <input type="number" value={count} readOnly />
        <button onClick={() => setCount(count + 1)}>+</button>
        <button className="btn-reset" onClick={() => setCount(0)}>Resetar</button>
      </section>
    </div>
  );
}
