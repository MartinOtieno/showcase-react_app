import { useParams } from "react-router-dom";
import { useState } from "react";

export default function EditProductPage() {

  const { id } = useParams();

  const [price, setPrice] = useState("");

  function updateProduct() {

    fetch(`http://localhost:3001/products/${id}`, {

      method: "PATCH",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        price
      })

    });

  }

  return (

    <div>

      <input
        placeholder="New price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={updateProduct}>
        Update
      </button>

    </div>

  );

}