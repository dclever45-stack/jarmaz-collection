import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70svh] flex-col items-center justify-center py-32 text-center">
      <p className="eyebrow text-gold-deep">Error 404</p>
      <h1 className="mt-5 font-display text-[3rem] leading-none md:text-[6rem]">
        This page has <span className="font-serif italic text-pine">slipped a stitch.</span>
      </h1>
      <p className="mt-6 max-w-md text-sm leading-relaxed text-stone">
        The piece you were looking for may have sold out or moved. The full collection is still
        waiting for you.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn btn-primary">
          <span>Shop the collection</span>
        </Link>
        <Link href="/" className="btn btn-outline">
          <span>Back home</span>
        </Link>
      </div>
    </section>
  );
}
