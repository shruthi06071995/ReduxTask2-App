import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/action";
import SearchFilter from "./SearchFilter";


const productData = [
    { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
    { id: 2, name: "Phone", price: 20000, category: "Electronics" },
    { id: 3, name: "Shoes", price: 2000, category: "Fashion" },
    { id: 4, name: "Watch", price: 3000, category: "Fashion" },
];

function ProductList() {
    const dispatch = useDispatch();

    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");
    const [filter, setFilter] = useState("");

    let filteredProducts = productData
        .filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter((p) =>
            filter ? p.category === filter : true
        );

    if (sort === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <div>
            <h2>Products</h2>

            {/* ✅ Separate Component */}
            <SearchFilter
                search={search}
                setSearch={setSearch}
                sort={sort}
                setSort={setSort}
                filter={filter}
                setFilter={setFilter}
            />

            {filteredProducts.map((product) => (
                <div key={product.id}>
                    <h4>{product.name}</h4>
                    <p>₹{product.price}</p>
                    <button onClick={() => dispatch(addToCart(product))}>
                        Add to Cart
                    </button>
                </div>
            ))}
        </div>
    );
}

export default ProductList;