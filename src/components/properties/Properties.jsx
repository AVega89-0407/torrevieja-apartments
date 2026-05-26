import styles from '../properties/Properties.module.css';
import { properties } from '../../data/properties';
import { useState } from "react";
import PropertyCard from '../card/PropertyCard';

const ITEMS_PER_PAGE = 3;

export default function Properties({ properties }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(properties.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const visible = properties.slice(start, start + ITEMS_PER_PAGE);

  return (
    <section>
      <div className="property-grid">
        {visible.map(p => <PropertyCard key={p.id} property={p} />)}
      </div>

      <div className={styles.pagination}>
        <button className={styles.btn}
          onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>‹</button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`${styles.pageBtn} ${page === currentPage ? styles.active : ''}`}
          >
            {page}
          </button>
        ))}

        <button className={styles.btn}
          onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>›</button>
      </div>
    </section>
  );
}