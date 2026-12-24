import { profile } from "@/data/portfolio";
import { SectionLink } from "./SectionLink";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <p className="wrap flex justify-between gap-x-6 py-6 text-base text-muted">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <SectionLink href="#top" className="link">
          Back to top
        </SectionLink>
      </p>
    </footer>
  );
}
