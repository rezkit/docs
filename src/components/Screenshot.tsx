import React, {useEffect, useState} from 'react';
import styles from './Screenshot.module.css';

type Props = {src: string; alt: string; caption?: string};

/** A small screenshot thumbnail that opens full size when clicked. */
export default function Screenshot({src, alt, caption}: Props): JSX.Element {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <figure className={styles.figure}>
        <button type="button" className={styles.thumb} onClick={() => setOpen(true)} title="Click to enlarge">
          <img src={src} alt={alt} loading="lazy" />
        </button>
        <figcaption className={styles.caption}>🔍 {caption ?? 'Click to enlarge'}</figcaption>
      </figure>
      {open && (
        <div className={styles.overlay} role="dialog" aria-label={alt} onClick={() => setOpen(false)}>
          <img src={src} alt={alt} />
        </div>
      )}
    </>
  );
}
