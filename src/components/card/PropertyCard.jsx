import React from 'react';
import styles from './PropertyCard.module.css';

function PropertyCard({ property }) {
  const { title, location, tags, price, image, status } = property;

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
        {status && <span className={styles.badge}>{status}</span>}
      </div>

      <div className={styles.content}>
        <p className={styles.location}>{location}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.features}>{tags.join(' · ')}</p>
        
        <hr className={styles.divider} />

        <div className={styles.footer}>
          <div className={styles.price}>
            {price.toLocaleString('sv-SE')} kr 
            <span className={styles.priceUnit}>/ vecka</span>
          </div>
          <button className={styles.bookButton}>Boka</button>
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;