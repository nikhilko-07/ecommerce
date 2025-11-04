import { useState, useEffect } from "react";
import axios from "axios";
import Layout from "@/components/Layout";

export default function Admin() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({
        name: "",
        slug: "",
        description: "",
        price: "",
        category: "",
        inventory: "",
    });
    const [editId, setEditId] = useState(null);

    // ✅ Fetch products client-side
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get("/api/products");
            setProducts(res.data);
        } catch (err) {
            console.error(err);
            alert("Failed to fetch products");
        }
    };

    // ✅ Add or update product
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...form, adminKey: "mysecretkey" }; // 👈 add here

            if (editId) {
                await axios.put(`/api/products/${editId}`, payload);
                alert("✅ Product updated successfully!");
            } else {
                await axios.post("/api/products", payload);
                alert("✅ Product added successfully!");
            }

            setForm({
                name: "",
                slug: "",
                description: "",
                price: "",
                category: "",
                inventory: "",
            });
            setEditId(null);
            fetchProducts();
        } catch (error) {
            console.error("Error:", error.message);
            alert(error.response?.data?.message || "❌ Failed to save product.");
        }
    };


    // ✅ Load existing product into form for editing
    const handleEdit = (product) => {
        setForm({
            name: product.name,
            slug: product.slug,
            description: product.description,
            price: product.price,
            category: product.category,
            inventory: product.inventory,
        });
        setEditId(product.slug);
    };

    return (
        <Layout>
            <div style={styles.wrapper}>
                <h1 style={styles.heading}>🧑‍💼 Admin Panel</h1>
                <p style={styles.subtext}>
                    Add new products or update existing ones.
                </p>

                <form onSubmit={handleSubmit} style={styles.form}>
                    {Object.keys(form).map((k) => (
                        <input
                            key={k}
                            style={styles.input}
                            placeholder={k}
                            value={form[k]}
                            onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                            required
                        />
                    ))}
                    <button  type="submit" style={styles.button}>
                        {editId ?  "💾 Update Product" : "➕ Add Product"}
                    </button>
                </form>

                <h2 style={styles.subheading}>🧾 Existing Products</h2>
                <div style={styles.list}>
                    {products.map((p) => (
                        <div key={p._id} style={styles.productCard}>
                            <h3>{p.name}</h3>
                            <p style={styles.desc}>{p.description}</p>
                            <p>₹{p.price}</p>
                            <p>Stock: {p.inventory}</p>
                            <button style={styles.editBtn} onClick={() => handleEdit(p)}>
                                ✏️ Edit
                            </button>
                        </div>
                    ))}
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
        fontSize: "2rem",
        fontWeight: "700",
        textAlign: "center",
    },
    subtext: {
        textAlign: "center",
        color: "#666",
        marginBottom: "2rem",
    },
    form: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1rem",
        marginBottom: "2rem",
        backgroundColor: "#fff",
        padding: "1.5rem",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    },
    input: {
        padding: "0.75rem",
        border: "1px solid #ddd",
        borderRadius: "8px",
    },
    button: {
        gridColumn: "1 / -1",
        padding: "0.9rem",
        backgroundColor: "#0070f3",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "1rem",
        fontWeight: "600",
        transition: "background 0.3s ease",
    },
    subheading: {
        fontSize: "1.5rem",
        fontWeight: "600",
        marginBottom: "1rem",
    },
    list: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1rem",
    },
    productCard: {
        background: "#fff",
        padding: "1rem",
        borderRadius: "10px",
        boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
    },
    desc: {
        color: "#555",
        fontSize: "0.9rem",
    },
    editBtn: {
        marginTop: "0.5rem",
        background: "#16a34a",
        color: "#fff",
        border: "none",
        padding: "0.5rem 1rem",
        borderRadius: "6px",
        cursor: "pointer",
    },
};
