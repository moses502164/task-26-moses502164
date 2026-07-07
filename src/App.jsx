import { useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([
    "Laptop",
    "Mobile",
    "Keyboard",
  ]);

  const [newProduct, setNewProduct] = useState("");

  function addProduct() {
    if (newProduct.trim() === "") return;

    setProducts([...products, newProduct]);
    setNewProduct("");
  }

  function deleteProduct(index) {
    const updatedProducts = products.filter((_, i) => i !== index);
    setProducts(updatedProducts);
  }

  return (
    <div className="container">
      <h1>Product Manager</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter Product"
          value={newProduct}
          onChange={(e) => setNewProduct(e.target.value)}
        />

        <button onClick={addProduct}>Add Product</button>
      </div>

      <div className="product-list">
        {products.map((product, index) => (
          <div className="card" key={index}>
            <span>{product}</span>

            <button onClick={() => deleteProduct(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;