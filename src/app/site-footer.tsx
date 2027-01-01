import Link from "next/link";

const pinterest = "https://www.pinterest.com/thedailyfindshubx/";

export default function SiteFooter({ tagline }: { tagline?: string }) {
  return (
    <footer id="about" className="mt-auto bg-[#1d1d1b] py-10 text-[#f8f6f1]">
      <div className="mx-auto w-[min(1240px,calc(100%-48px))]">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <Link href="/" className="inline-block font-serif text-3xl font-bold leading-[.85] tracking-[-.075em]">
              The Daily<br />Finds Hub
            </Link>
            {tagline && <p className="mt-4 text-[10px] uppercase tracking-[.13em]">{tagline}</p>}
          </div>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-bold uppercase tracking-[.12em]">
            <Link className="py-4 hover:underline" href="/fashion">Lookbook</Link>
            <Link className="py-4 hover:underline" href="/#journal">Journal</Link>
            <a href={pinterest} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#d9e179] px-4 py-3 text-[#d9e179] hover:bg-[#d9e179] hover:text-[#1d1d1b]">
              Follow on Pinterest <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/25 pt-5 text-xs leading-5 text-[#d8d4ca] md:flex-row md:justify-between">
          <p>As an Amazon Associate I earn from qualifying purchases.</p>
          <p>© {new Date().getFullYear()} The Daily Finds Hub</p>
        </div>
      </div>
    </footer>
  );
}
