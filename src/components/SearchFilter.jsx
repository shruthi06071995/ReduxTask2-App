import React from "react";

function SearchFilter({ search, setSearch, sort, setSort, filter, setFilter }) {
    return (
        <div style={{ marginBottom: "20px" }}>
            <input
                type="text"
                placeholder="Search product..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Sort By</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
            </select>

            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="">Filter By Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
            </select>
        </div>
    );
}

export default SearchFilter;