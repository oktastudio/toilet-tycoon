import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col justify-end gap-6 bg-aspal px-6 pb-12 pt-16">
      <div>
        <p className="text-sm text-beton/70">SPBU, jam 22.00</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight text-sinyal">
          Toilet Tycoon
          <br />
          Shift Terakhir
        </h1>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-beton">
          Jaga toilet, layani pengunjung, dan bertahan sampai pagi.
        </p>
      </div>

      <Link
        href="/play"
        className="rounded-xl bg-sinyal px-6 py-4 text-center text-lg font-bold text-aspal active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beton"
      >
        Mulai shift
      </Link>
    </main>
  );
}
