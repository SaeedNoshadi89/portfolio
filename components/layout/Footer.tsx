import { navSections, profile, sections } from "@/data";
import { ArrowUp } from "@/components/ui/icons";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>
          © {new Date().getFullYear()} {profile.name}. {sections.footer.rights}
        </span>
        <nav className={styles.links} aria-label="Footer">
          {navSections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.label}
            </a>
          ))}
        </nav>
        <a href="#home" className={styles.top}>
          <span className={styles.topIcon}>
            <ArrowUp size={14} />
          </span>{" "}
          {sections.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
