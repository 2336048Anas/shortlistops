import Link from "next/link";
import { CALENDLY_URL } from "@/lib/config";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="section-wrap flex h-16 items-center justify-between">
        <Link href="#top" className="text-lg font-semibold tracking-tight">
          ShortlistOps
        </Link>
        <Link href={CALENDLY_URL} className="cta-primary" target="_blank" rel="noreferrer">
          Book a 20-min Workflow Audit
        </Link>
      </div>
    </header>
  );
}
