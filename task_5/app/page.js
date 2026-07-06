import Link from "next/link"

export default function HomePage() {
    return (
        <main style={{ padding: "2rem" }}>
            <h1>Welcome to the Home Page</h1>
            <p>This page was reached via client-side routing.</p>

            <Link href="/details" style={{ color: "blue", textDecoration: "underline" }}>
                Go to Details Page
            </Link>
        </main>
    );
}