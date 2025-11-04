import Link from "next/link";

export default function Layout({ children }) {
    return (
        <div>
            <header className="container header">
                <div>
                    <h1 style={{margin:0}}>MiniShop</h1>
                    <div className="small">Next.js assignment demo</div>
                </div>
                <nav className="nav">
                    <Link href="/">Home</Link>
                    <Link href="/dashboard">Dashboard</Link>
                    <Link href="/admin">Admin</Link>
                </nav>
            </header>
            <main className="container">{children}</main>
            <footer className="container footer">
                © {new Date().getFullYear()} MiniShop — demo project
            </footer>
        </div>
    );
}
