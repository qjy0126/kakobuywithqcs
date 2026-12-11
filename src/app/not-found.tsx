import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center" }}>
        <h1 className="sectionTitle">Page not found</h1>
        <p className="sectionLead">That find isn’t in the catalog yet.</p>
        <Link href="/" style={{ color: "var(--link)", fontWeight: 700 }}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
