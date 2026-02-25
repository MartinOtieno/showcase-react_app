import { useState, useEffect } from "react";

export default function useProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return { products, setProducts };

}