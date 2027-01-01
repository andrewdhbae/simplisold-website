import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-trust">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl text-navy">Page not found</h1>
      <p className="mt-4 text-slate">
        That page is not on the SimpliSold site. Head back home or request a
        cash offer.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-trust px-5 py-3 text-sm font-semibold text-white"
      >
        Back to SimpliSold
      </Link>
    </section>
  );
}
