import Link from "next/link";

export default function ProductCard({ product }) {
    return (
        <div
            style={cardStyles.card}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.1)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 3px 10px rgba(0,0,0,0.05)";
            }}
        >
            <img
                src="https://res.cloudinary.com/di4uufzov/image/upload/v1761653855/ping/fflfqjp0jblis7ipwtkk.jpg"
                alt={product.name}
                style={cardStyles.image}
            />
            <h3 style={cardStyles.title}>{product.name}</h3>
            <p style={cardStyles.price}>₹{product.price}</p>
            <p style={cardStyles.desc}>
                {product.description.length > 80
                    ? product.description.slice(0, 80) + "..."
                    : product.description}
            </p>
            <Link href={`/products/${product.slug}`} passHref legacyBehavior>
                <a style={cardStyles.button}>View Details</a>
            </Link>


        </div>
    );
}

const cardStyles = {
    card: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        padding: "1.5rem",
        textAlign: "center",
        border: "1px solid #eee",
        boxShadow: "0 3px 10px rgba(0,0,0,0.05)",
        transition: "all 0.3s ease",
    },
    image: {
        width: "100%",
        height: "200px",
        objectFit: "cover",
        borderRadius: "10px",
        marginBottom: "1rem",
    },
    title: {
        fontSize: "1.2rem",
        fontWeight: "600",
        color: "#222",
        marginBottom: "0.4rem",
    },
    price: {
        color: "#0070f3",
        fontWeight: "600",
        fontSize: "1.1rem",
        marginBottom: "0.5rem",
    },
    desc: {
        color: "#555",
        fontSize: "0.9rem",
        marginBottom: "1rem",
    },
    button: {
        padding: "0.6rem 1.2rem",
        backgroundColor: "#0070f3",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "500",
        textDecoration: "none",
        transition: "background 0.2s ease",
    },
};
