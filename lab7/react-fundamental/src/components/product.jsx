import { useEffect, useState } from "react";
import "../App.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();
      setProducts(data.Products);
      console.log(data.Products);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <>
      <h1>Total {products.total} Products found </h1>
    </>
  );
};
export default Products;