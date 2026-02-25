import { useState } from "react";

export default function AddProductPage() {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    fetch("http://localhost:3001/products", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name,
        price
      })

    });

  }

  return (

    <form onSubmit={handleSubmit}>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <button>Add Product</button>

    </form>

  );

}