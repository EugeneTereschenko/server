import Link from "next/link";

export default function AboutPage() {
    return (
        <main style={{ padding: "2rem" }}>
            <h1>About Page</h1>
            <p>This page is at the <code>/about</code> route.</p>

            <Link href="/" style={{ color: "blue", textDecoration: "underline" }}>
                Go back to Home
            </Link>
        </main>
    );
}
