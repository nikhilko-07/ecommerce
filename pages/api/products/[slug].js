import Product from "@/models/Product";

const ADMIN_KEY = "mysecretkey";

export default async function handler(req, res) {

    try {
        const { slug } = req.query;

        if (req.method === "GET") {
            const product = await Product.findOne({ slug });
            if (!product) return res.status(404).json({ message: "Not found" });
            return res.status(200).json(product);
        }

        if (req.method === "PUT") {
            const { adminKey, ...data } = req.body;
            if (adminKey !== ADMIN_KEY)
                return res.status(403).json({ message: "Unauthorized" });

            console.log(slug);
            const product = await Product.findOneAndUpdate({ slug }, data, { new: true });
            if (!product) return res.status(404).json({ message: "Not found" });

            return res.status(200).json(product);
        }
    }catch(error) {
        console.log(error);
        return res.status(500).json({ error: error.message });
    }
}
