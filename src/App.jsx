import { useState } from 'react';
import ProductList from './components/ProductList.jsx';

export default function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [name, setName] = useState('');

  function toggleProducts() {
    setShowProducts(!showProducts);
  }

  function handleNameChange(event) {
    setName(event.target.value);
  }

  return (
    <main className="shell">
      <h1>React Product Dashboard</h1>

      <p className="welcome">Hello, {name}</p>

      <div className="field">
        <label htmlFor="customer-name">Your name</label>
        <input
          id="customer-name"
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Write your name"
        />
      </div>

      <button type="button" className="toggle" onClick={toggleProducts}>
        {showProducts ? 'Hide Products' : 'Show Products'}
      </button>

      {showProducts ? <ProductList /> : <p className="hint">Products are hidden.</p>}
    </main>
  );
}
