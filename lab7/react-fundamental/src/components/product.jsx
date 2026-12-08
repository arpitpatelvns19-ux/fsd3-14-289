import {useState} from "react";

const Product = () => {
    const [product, setPrice] = useState(0);
    const [loadProduct, setQuantity] = useState(0);
    try {
        const response = await fetch("https://dummyjson.com/products/1");
        const data = await response.json();
        setProduct(data);
    } catch (error) {
        console.log("Error fetching product data:", error);
    }
    };
    useEffect(() => {
        
        loadProduct();
    
    }, []);

    return (
        <div>
            <h2>Product</h2>
            <p>Price: ${product.toFixed(2)}</p>
            <p>Quantity: {loadProduct}</p>
        </div>
    );
}

export default Product;