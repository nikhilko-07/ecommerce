import { useState } from "react";
import axios from "axios";
import ProductCard from "@/components/ProductCard";
import Layout from "@/components/Layout";

export async function getStaticProps() {
    const res = await axios.get("http://localhost:3000/api/products");
    return { props: { products: res.data }, revalidate: 60 };
}

export default function Home({ products }) {
    const [query, setQuery] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const filtered = products.filter((p) => {
        const matchesName = p.name.toLowerCase().includes(query.toLowerCase());
        const matchesPrice =
            (!minPrice || p.price >= parseInt(minPrice)) &&
            (!maxPrice || p.price <= parseInt(maxPrice));
        return matchesName && matchesPrice;
    });

    return (
        <Layout>
            <div style={styles.wrapper}>
                <h1 style={styles.heading}>🛍️ Product Catalog</h1>
                <p style={styles.subtext}>
                    Browse our latest products and discover great deals.
                </p>

                {/* 🔍 Search & Filter Bar */}
                <div style={styles.filterBar}>
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={styles.input}
                    />
                    <input
                        type="number"
                        placeholder="Min price"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        style={styles.inputSmall}
                    />
                    <input
                        type="number"
                        placeholder="Max price"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        style={styles.inputSmall}
                    />
                </div>

                {/* 🧱 Products Grid */}
                <div style={styles.grid}>
                    {filtered.length > 0 ? (
                        filtered.map((p) => (
                            <div key={p._id} style={styles.cardContainer}>
                                <ProductCard product={p} />
                            </div>
                        ))
                    ) : (
                        <p style={styles.noResult}>No products found</p>
                    )}
                </div>
            </div>
        </Layout>
    );
}

const styles = {
    wrapper: {
        padding: "3rem 2rem",
        background: "linear-gradient(180deg, #f9f9f9 0%, #fff 100%)",
        minHeight: "100vh",
    },
    heading: {
        fontSize: "2.3rem",
        fontWeight: "700",
        textAlign: "center",
        marginBottom: "0.5rem",
        color: "#222",
    },
    subtext: {
        textAlign: "center",
        color: "#666",
        marginBottom: "2rem",
        fontSize: "1.05rem",
    },
    filterBar: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "1rem",
        marginBottom: "2.5rem",
        flexWrap: "wrap",
    },
    input: {
        padding: "0.6rem 1rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        width: "250px",
        fontSize: "1rem",
    },
    inputSmall: {
        padding: "0.6rem 1rem",
        borderRadius: "8px",
        border: "1px solid #ccc",
        width: "120px",
        fontSize: "1rem",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "1.8rem",
        justifyContent: "center",
        alignItems: "stretch",
    },
    cardContainer: {
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
    },
    noResult: {
        textAlign: "center",
        color: "#888",
        fontSize: "1.1rem",
    },
};
