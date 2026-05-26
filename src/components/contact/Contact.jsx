import styles from "../contact/Contact.module.css";
import { Phone } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <section className={styles.contact}>
        <p className={styles.title}>Kontakt</p>
        <h3 className={styles.subtitle}>Frågor? <br />
        Vi svarar snabbt.
        </h3>
        <p className={styles.info}>Ring eller maila oss direkt — <br /> ingen krånglig bokning, inget formulär. <br /> Vi hjälper dig hitta rätt boende.</p>
        <ul className={styles.infoList}>
        <li><Phone /><a href="tel:+46701486666">+46 (7) 70 148 66 66</a></li>
        <li><a href="mailto:andrea.vega@live.se">andrea.vega@live.se</a></li>
          <li><a href="wa.me:+46701486666">+46 (7) 70 148 66 66</a></li>
          </ul>
    </section>
    </>
  )
}