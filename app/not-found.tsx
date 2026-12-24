import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="wrap py-24 md:py-32">
      <h1 className="text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-muted">There’s nothing at this address.</p>
      <Link href="/projects" className="btn btn-outline mt-8">
        See my work
      </Link>
    </main>
  );
}
