
import { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();

      setProducts(data.products);
      setTotal(data.total);

      console.log(data.products);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  if (loading) {
    return <h2 className="text-xl text-blue-600">Loading products...</h2>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Total {total} Products Found
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl transition"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-contain mb-4"
            />

            <h2 className="text-lg font-bold text-gray-800">
              {product.title}
            </h2>

            <p className="text-gray-500 text-sm my-2">
              {product.description}
            </p>

            <p className="text-xl font-bold text-green-600">
              ${product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
