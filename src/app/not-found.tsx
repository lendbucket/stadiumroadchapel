import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-padding bg-limestone-50">
      <div className="container-narrow text-center">
        <h1 className="font-display text-6xl font-bold text-oak">404</h1>
        <p className="mt-4 text-oak-500 font-body text-lg">
          This page does not exist. You might have followed an old link or
          typed the address wrong.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/contact" className="btn-outline">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
