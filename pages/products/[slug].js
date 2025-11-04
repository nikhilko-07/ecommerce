import { useRouter } from "next/router";
import axios from "axios";
import Layout from "@/components/Layout";

export async function getStaticPaths() {
    const baseURL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const res = await axios.get(`${baseURL}/api/products`);
    const paths = res.data.map((p) => ({ params: { slug: p.slug } }));
    return { paths, fallback: "blocking" };
}

export async function getStaticProps({ params }) {
    const baseURL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    try {
        const res = await axios.get(`${baseURL}/api/products/${params.slug}`);
        const product = res.data;

        return {
            props: {
                product,
                generatedAt: new Date().toISOString(),
            },
            revalidate: 60,
        };
    } catch (error) {
        console.error("Error fetching product:", error);
        return { notFound: true };
    }
}


export default function ProductPage({ product, generatedAt }) {
    const router = useRouter();

    // ⏳ Loading state for fallback pages
    if (router.isFallback) {
        return (
            <Layout>
                <div style={styles.loadingContainer}>
                    <p style={styles.loadingText}>Loading product details...</p>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div style={styles.container}>
                <div style={styles.card}>
                    <img
                        src={
                            product.image ||
                            "https://res.cloudinary.com/di4uufzov/image/upload/v1761653855/ping/fflfqjp0jblis7ipwtkk.jpg"
                        }
                        alt={product.name}
                        style={styles.image}
                    />
                    <div style={styles.details}>
                        <h2 style={styles.title}>{product.name}</h2>
                        <p style={styles.desc}>{product.description}</p>
                        <p style={styles.price}>₹{product.price}</p>
                        <p style={styles.stock}>
                            Stock:{" "}
                            <span
                                style={{
                                    color: product.inventory > 5 ? "#16a34a" : "#dc2626",
                                    fontWeight: "600",
                                }}
                            >
                {product.inventory}
              </span>
                        </p>
                        <p style={styles.time}>
                            <small>
                                🕒 Page last generated at:{" "}
                                {new Date(generatedAt).toLocaleTimeString()}
                            </small>
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

const styles = {
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "3rem 1rem",
        background: "linear-gradient(180deg, #f9f9f9 0%, #fff 100%)",
        minHeight: "70vh",
    },
    card: {
        display: "flex",
        flexDirection: "row",
        gap: "2rem",
        backgroundColor: "#fff",
        borderRadius: "14px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
        padding: "2rem",
        maxWidth: "900px",
        width: "100%",
        alignItems: "flex-start",
        flexWrap: "wrap",
    },
    image: {
        flex: "1",
        maxWidth: "350px",
        height: "350px",
        borderRadius: "10px",
        objectFit: "cover",
        border: "1px solid #eee",
    },
    details: {
        flex: "2",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
    },
    title: {
        fontSize: "2rem",
        fontWeight: "700",
        color: "#222",
        marginBottom: "0.3rem",
    },
    desc: {
        color: "#555",
        lineHeight: "1.6",
        fontSize: "1rem",
    },
    price: {
        color: "#0070f3",
        fontSize: "1.4rem",
        fontWeight: "700",
    },
    stock: {
        fontSize: "1rem",
        color: "#444",
    },
    button: {
        marginTop: "1rem",
        padding: "0.8rem 1.6rem",
        backgroundColor: "#0070f3",
        color: "#fff",
        fontSize: "1rem",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        width: "fit-content",
        transition: "background 0.2s ease",
    },
    buttonHover: {
        backgroundColor: "#0056c1",
    },
    time: {
        marginTop: "1rem",
        color: "#666",
        fontSize: "0.9rem",
    },
    loadingContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "70vh",
    },
    loadingText: {
        fontSize: "1.2rem",
        color: "#555",
    },
};
