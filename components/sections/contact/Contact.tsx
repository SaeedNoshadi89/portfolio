import type { ReactNode } from "react";
import { profile, sections } from "@/data";
import { ArrowUpRight, GitHub, LinkedIn, Mail, Phone, Send } from "@/components/ui/icons";
import styles from "./Contact.module.css";

const copy = sections.contact;

type Channel = { label: string; value: string; href: string; icon: ReactNode };

/** Web links open in a new tab; mailto: and tel: links don't. */
const external = (href: string) => (/^(mailto|tel):/.test(href) ? {} : { target: "_blank", rel: "noreferrer" });

/** Lets an email address wrap before "@" (never mid-word) on very small screens. */
function softBreakAtAt(value: string): ReactNode {
  const at = value.indexOf("@");
  if (at <= 0) return value;
  return (
    <>
      {value.slice(0, at)}
      <wbr />
      {value.slice(at)}
    </>
  );
}

function ChannelList({ channels }: { channels: Channel[] }) {
  return (
    <ul className={styles.channels}>
      {channels.map((c) => (
        <li key={c.label}>
          <a href={c.href} {...external(c.href)} className={`glass ${styles.channel}`}>
            <span className={styles.icon}>{c.icon}</span>
            <span>
              <span className={styles.label}>{c.label}</span>
              <span className={styles.value}>{softBreakAtAt(c.value)}</span>
            </span>
            <ArrowUpRight />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Contact() {
  const email = profile.email ? `mailto:${profile.email}` : "";
  const channels: Channel[] = [
    ...(email ? [{ label: "Email", value: profile.email, href: email, icon: <Mail size={20} /> }] : []),
    { label: "LinkedIn", value: profile.links.linkedin.handle, href: profile.links.linkedin.url, icon: <LinkedIn size={20} /> },
    { label: "GitHub", value: profile.links.github.handle, href: profile.links.github.url, icon: <GitHub size={20} /> },
  ];
  const phones: Channel[] = profile.phones.map((p) => ({
    label: p.label,
    value: p.display,
    href: `tel:${p.number}`,
    icon: <Phone size={20} />,
  }));

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className={`glass ${styles.cta}`}>
          <div className={styles.heading}>
            <p className={styles.kicker}>{copy.kicker}</p>
            <h2 className={styles.title}>
              {copy.title} <span aria-hidden>{copy.emoji}</span>
            </h2>
          </div>
          <p className={styles.text}>{copy.text}</p>
          <a href={profile.contactLink} {...external(profile.contactLink)} className={`btn btn--outline ${styles.button}`}>
            {copy.cta} <Send />
          </a>
        </div>

        <ChannelList channels={channels} />
        {phones.length > 0 && <ChannelList channels={phones} />}
      </div>
    </section>
  );
}
