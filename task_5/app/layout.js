import Link from "next/link";

export const metadata = {
    title: "Task 5 App",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <nav style={{ padding: "1rem", background: "#f0f0f0", display: "flex", gap: "1rem" }}>
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                    <Link href="/details">Details</Link>
                </nav>
                {children}
            </body>
        </html>
    );
}
