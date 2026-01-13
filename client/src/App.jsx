import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";
function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle");
    async function getData() {
      setStatus("loading");
      try {
      let response = await axios.get("http://localhost:4001/products");
      setProducts(response.data.data);
      setStatus("complete");
    } catch (error) {
      console.log(error);
      setStatus("error");
    }
    }
    async function deleteProduct(id) {
      await axios.delete(`http://localhost:4001/products/${id}`);
      getData();
    }
    useEffect(() => {
      getData();
    }, []);
  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      {status === "loading" && <h1>Loading...</h1>}
      {status === "error" && <h1>Fetching Error...</h1>}
      {status === "complete" && <div className="product-list">
        {products?.map((product, productId) => (
          <div className="product" key={productId}>
          <div className="product-preview">
            <img
              src={product.image}
              alt="some product"
              width="350"
              height="350"
            />
          </div>
          <div className="product-detail">
            <h1>Product name: {product.name}</h1>
            <h2>Product price: {product.price} Baht</h2>
            <p>Product description: {product.description}</p>
          </div>

          <button className="delete-button" onClick={() => deleteProduct(product.id)}>x</button>
        </div>  
        ))}
      </div>}
    </div>
  );
}

export default App;
