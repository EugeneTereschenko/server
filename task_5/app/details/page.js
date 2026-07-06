import Link from  "next/link";

export default function DetailsPage() {
    return (
        <main style={{ padding: "1rem" }}>
            <h1>Details Page</h1>
            <p>This page was reached via client-side routing, </p>

            <Link href="/" style={{ color: "blue", textDecoration: "underline" }}>
                Go back to Home
            </Link>
        </main>
    );
}