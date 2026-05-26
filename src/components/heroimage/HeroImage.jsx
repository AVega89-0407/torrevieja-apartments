import styles from './HeroImage.module.css';

export default function HeroImage({ heading, text }) {
  return (
    <section className={styles.hero}>
      <img
        className={styles.img}
        src="https://images.unsplash.com/photo-1599446942852-552a7b4dd392?q=80&w=1479&auto=format&fit=crop"
        alt="beach and palm trees"
      />
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.heading}>{heading}</h1>
        <p className={styles.text}>{text}</p>
      </div>
    </section>
  );
}