import { dbConnect } from "@/lib/dbConnect";
import Product from "@/models/Product";
const ADMIN_KEY = "mysecretkey"; // 🔐 hardcoded for local use

export default async function handler(req, res) {
    await dbConnect();

    if (req.method === "GET") {
        const products = await Product.find({});
        return res.status(200).json(products);
    }

    if (req.method === "POST") {
        const { name, slug, description, price, category, inventory, adminKey } = req.body;

        if (adminKey !== ADMIN_KEY)
            return alert("Unauthorized");

        const product = await Product.create({
            name,
            slug,
            description,
            price,
            category,
            inventory,
            lastUpdated: new Date(),
        });
        return res.status(201).json(product);
    }

    res.status(405).end();
}
