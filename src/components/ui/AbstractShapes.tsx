// src/components/ui/AbstractShapes.tsx
import styles from './AbstractShapes.module.css';

interface AbstractShapesProps {
  /** Variante: 'hero' usa todos os elementos; 'subtle' usa apenas blobs */
  variant?: 'hero' | 'subtle';
}

export function AbstractShapes({ variant = 'hero' }: AbstractShapesProps) {
  return (
    <div className={styles.layer} aria-hidden="true">
      <span className={`${styles.blob} ${styles.blobOne}`} />
      <span className={`${styles.blob} ${styles.blobTwo}`} />

      {variant === 'hero' && (
        <>
          <span className={`${styles.orbit} ${styles.orbitLarge}`} />
          <span className={`${styles.orbit} ${styles.orbitSmall}`} />
          <span className={`${styles.line} ${styles.lineOne}`} />
          <span className={`${styles.line} ${styles.lineTwo}`} />
        </>
      )}
    </div>
  );
}