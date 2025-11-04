import { dbConnect } from "@/lib/dbConnect";
import Product from "@/models/Product";
import Layout from "@/components/Layout";

export async function getServerSideProps() {
    await dbConnect();
    const products = await Product.find({});
    const total = products.length;
    const lowStock = products.filter((p) => p.inventory < 5).length;

    return {
        props: {
            stats: { total, lowStock },
            products: JSON.parse(JSON.stringify(products)),
        },
    };
}

export default function Dashboard({ stats, products }) {
    return (
        <Layout>
            <div style={styles.wrapper}>
                <h1 style={styles.title}>📦 Inventory Dashboard</h1>

                <div style={styles.statsBox}>
                    <div style={styles.statCard}>
                        <h3>Total Products</h3>
                        <p style={styles.number}>{stats.total}</p>
                    </div>
                    <div style={styles.statCard}>
                        <h3>Low Stock</h3>
                        <p style={{ ...styles.number, color: "#dc2626" }}>{stats.lowStock}</p>
                    </div>
                </div>

                <h2 style={styles.subtitle}>🧾 Product Inventory</h2>
                <table style={styles.table}>
                    <thead>
                    <tr>
                        <th>Name</th>
                        <th>Price (₹)</th>
                        <th>Inventory</th>
                    </tr>
                    </thead>
                    <tbody>
                    {products.map((p) => (
                        <tr key={p._id}>
                            <td>{p.name}</td>
                            <td>{p.price}</td>
                            <td
                                style={{
                                    color: p.inventory < 5 ? "#dc2626" : "#16a34a",
                                    fontWeight: "600",
                                }}
                            >
                                {p.inventory}
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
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
    title: {
        fontSize: "2rem",
        fontWeight: "700",
        textAlign: "center",
        marginBottom: "2rem",
    },
    statsBox: {
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        marginBottom: "2rem",
    },
    statCard: {
        background: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        borderRadius: "10px",
        padding: "1.5rem 2rem",
        textAlign: "center",
    },
    number: {
        fontSize: "1.8rem",
        fontWeight: "700",
        color: "#0070f3",
    },
    subtitle: {
        fontSize: "1.3rem",
        marginBottom: "1rem",
        color: "#333",
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        backgroundColor: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
        borderRadius: "10px",
        overflow: "hidden",
    },
    th: {
        backgroundColor: "#f3f4f6",
    },
    td: {
        borderBottom: "1px solid #eee",
        padding: "0.75rem",
    },
};
